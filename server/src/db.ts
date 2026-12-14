import mysql from 'mysql2/promise'

// Conexión a MySQL. Los valores llegan desde docker-compose (archivo .env).
export const db = mysql.createPool({
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER ?? 'hoops',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME ?? 'hoops_career',
  waitForConnections: true,
  connectionLimit: 10,
  // MySQL 8 pide la clave pública del servidor para autenticar sin TLS.
  // Solo se activa en local (red interna de Docker); en producción, usar TLS.
  allowPublicKeyRetrieval: process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === 'true',
})
