const mysql  = require('mysql2');
const dotenv = require('dotenv');
dotenv.config();

// Raw pool — needed for .getConnection() in transactions
const pool = mysql.createPool({
  host:               process.env.DB_HOST,
  user:               process.env.DB_USER,
  password:           process.env.DB_PASSWORD,
  database:           process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit:    10,
  queueLimit:         0,
});

// Promise-based pool — used for all normal queries (await db.query(...))
const db = pool.promise();

// Test connection on startup
db.getConnection()
  .then(conn => {
    console.log('MySQL Connected ✅');
    conn.release();
  })
  .catch(err => console.error('MySQL Connection Error:', err.message));

// Export BOTH so controllers can choose what they need
module.exports = { db, pool };