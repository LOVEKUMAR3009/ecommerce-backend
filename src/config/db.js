const { Pool } = require("pg");
const config = require("./config");
const translateDatabaseError = require("../errors/translators/database")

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
  try {
    return await pool.query(text, params);
  } catch (error) {
    throw translateDatabaseError(error);
  }
}

module.exports = {
  pool,
  connect,
  query,
};
