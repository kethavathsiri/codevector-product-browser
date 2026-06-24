import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");
  const [cursor, setCursor] = useState(null);

  const API = "http://localhost:5000/products";

  const loadProducts = async (reset = false) => {
    try {
      let url = API;

      const params = [];

      if (category) {
        params.push(`category=${category}`);
      }

      if (!reset && cursor) {
        params.push(
          `cursor_time=${encodeURIComponent(
            cursor.updated_at
          )}`
        );

        params.push(
          `cursor_id=${cursor.id}`
        );
      }

      if (params.length > 0) {
        url += "?" + params.join("&");
      }

      const res = await axios.get(url);

      if (reset) {
        setProducts(res.data.products);
      } else {
        setProducts((prev) => [
          ...prev,
          ...res.data.products,
        ]);
      }

      setCursor(res.data.nextCursor);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadProducts(true);
  }, [category]);

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1>Product Browser</h1>

      <div style={{ marginBottom: "20px" }}>
        <label>
          Category:
        </label>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          style={{
            marginLeft: "10px",
            padding: "5px",
          }}
        >
          <option value="">
            All Categories
          </option>

          <option value="Books">
            Books
          </option>

          <option value="Electronics">
            Electronics
          </option>

          <option value="Clothing">
            Clothing
          </option>

          <option value="Home">
            Home
          </option>

          <option value="Toys">
            Toys
          </option>
        </select>
      </div>

      <p>
        Showing {products.length} products
      </p>

      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>

              <td>{product.name}</td>

              <td>{product.category}</td>

              <td>₹{product.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={() => loadProducts()}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Load More
      </button>
    </div>
  );
}

export default App;