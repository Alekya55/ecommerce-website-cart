import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductList() {
  const { query } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((item) =>
          item.title.toLowerCase().includes(query.toLowerCase())
        );
        setProducts(filtered);
      });
  }, [query]);

  return (
    <div>
      

      <div className="grid">
        {products.map((product) => (
          <div key={product.id} className="home-card">
            <img src={product.image} />
            <h4>{product.title}</h4>
            <p className="price">₹ {product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}