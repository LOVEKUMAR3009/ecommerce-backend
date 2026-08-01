const { Pool } = require("pg");
const config = require("./config");

const pool = new Pool({
  host: config.database.host,
  port: config.database.port,
  user: config.database.user,
  password: config.database.password,
  database: config.database.name,
});

async function connect() {
  const client = await pool.connect();
  client.release();
}

async function query(text, params) {
  return pool.query(text, params);
}

module.exports = {
  pool,
  connect,
  query,
};
