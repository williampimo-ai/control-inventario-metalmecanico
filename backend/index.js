const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

// Configuración de Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Control de Inventario Metalmecánico',
      version: '1.0.0',
      description: 'Documentación REST para el registro y consulta de movimientos de inventario en planta.',
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Servidor local',
      },
    ],
  },
  apis: ['./index.js'],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

/**
 * @swagger
 * /api/v1/inventario/movimiento:
 *   get:
 *     summary: Obtiene el listado de movimientos registrados en Supabase
 *     tags: [Inventario]
 *     responses:
 *       200:
 *         description: Lista de movimientos obtenida correctamente
 *       400:
 *         description: Error en la consulta a Supabase
 */
app.get('/api/v1/inventario/movimiento', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('movimientos')
      .select('*');

    if (error) {
      console.error("ERROR AL CONSULTAR SUPABASE:", error);
      return res.status(400).json({ error: error.message });
    }

    res.status(200).json(data);
  } catch (err) {
    console.error("Error en servidor:", err);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

/**
 * @swagger
 * /api/v1/inventario/movimiento:
 *   post:
 *     summary: Registra un nuevo movimiento de inventario
 *     tags: [Inventario]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - codigo_barras
 *               - cantidad
 *             properties:
 *               codigo_barras:
 *                 type: string
 *                 example: "PAS-1002"
 *               id_proceso:
 *                 type: integer
 *                 example: 2
 *               cantidad:
 *                 type: integer
 *                 example: 50
 *               tipo_movimiento:
 *                 type: string
 *                 example: "Entrada"
 *     responses:
 *       200:
 *         description: ¡Guardado con éxito!
 *       400:
 *         description: Faltan campos obligatorios o error en base de datos
 */
app.post('/api/v1/inventario/movimiento', async (req, res) => {
  try {
    const { codigo_barras, id_proceso, cantidad, tipo_movimiento } = req.body;

    // Validación: asegurar que los datos no estén vacíos
    if (!codigo_barras || !cantidad) {
      return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    // Insertar en Supabase - convertimos valores a número por seguridad
    const { data, error } = await supabase
      .from('movimientos')
      .insert([{
        codigo_barras: codigo_barras.toString(),
        id_proceso: parseInt(id_proceso),
        cantidad: parseInt(cantidad),
        tipo_movimiento: tipo_movimiento
      }]);

    if (error) {
      console.error("ERROR DETALLADO DE SUPABASE:", error);
      return res.status(400).json({ error: error.message });
    }

    console.log("Movimiento registrado exitosamente");
    res.status(200).json({ mensaje: "¡Guardado con éxito!" });

  } catch (err) {
    console.error("Error en servidor:", err);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend corriendo en puerto ${PORT}`);
  console.log(`Swagger disponible en http://localhost:${PORT}/api-docs`);
});