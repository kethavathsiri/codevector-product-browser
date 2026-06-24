const pool = require("../db/db");

exports.getProducts = async (req, res) => {
  try {

    const limit = parseInt(req.query.limit) || 20;

    const category = req.query.category;

    const cursorTime = req.query.cursor_time;
    const cursorId = req.query.cursor_id;

    let query = `
      SELECT *
      FROM products
    `;

    const values = [];
    const conditions = [];

    if (category) {
      values.push(category);
      conditions.push(`category = $${values.length}`);
    }

    if (cursorTime && cursorId) {

      values.push(cursorTime);
      values.push(cursorId);

      conditions.push(`
      (
        updated_at < $${values.length - 1}
        OR
        (
          updated_at = $${values.length - 1}
          AND id < $${values.length}
        )
      )
      `);
    }

    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    values.push(limit);

query += `
  ORDER BY updated_at DESC, id DESC
  LIMIT $${values.length}
`;

    const result = await pool.query(query, values);

    const products = result.rows;

    let nextCursor = null;

    if (products.length > 0) {

      const lastProduct =
        products[products.length - 1];

      nextCursor = {
        updated_at: lastProduct.updated_at,
        id: lastProduct.id
      };
    }

    res.json({
      products,
      nextCursor
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error"
    });

  }
};