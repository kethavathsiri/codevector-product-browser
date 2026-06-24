const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

async function test() {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("Connected!");
    console.log(result.rows);
  } catch (err) {
    console.log(err);
  }
}

test();