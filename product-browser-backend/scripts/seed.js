const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

async function seed() {
  try {

    const query = `
      INSERT INTO products
      (name, category, price, created_at, updated_at)

      SELECT
        'Product ' || g,

        (ARRAY[
          'Electronics',
          'Books',
          'Clothing',
          'Toys',
          'Home'
        ])[floor(random()*5+1)],

        round((random()*1000)::numeric,2),

        NOW() - (random()*interval '365 days'),

        NOW() - (random()*interval '365 days')

      FROM generate_series(1,200000) g;
    `;

    await pool.query(query);

    console.log("200000 Products Inserted!");

  } catch(err) {
    console.log(err);
  } finally {
    await pool.end();
  }
}

seed();