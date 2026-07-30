import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

export default function Searchbar() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  const navigate = useNavigate();

  // Fetch products once
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  // Debounced search
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(() => {
      const filtered = products.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase())
      );

      setSuggestions(filtered.slice(0, 6));
    }, 500);

    return () => clearTimeout(timer);
  }, [query, products]);

  const handleSelect = (text) => {
    setQuery(text);
    setSuggestions([]);
    navigate(`/products/${text}`);
  };

  const handleSearch = () => {
    const product = products.find((item) =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );

    if (product) {
      navigate(`/products/${product.title}`);
      setSuggestions([]);
    } else {
      alert("Product not found");
    }
  };

  return (
    <div className="searchbar" style={{ position: "relative" }}>
      <input
        className="input-feild"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <Search onClick={handleSearch} className="search-icon" />

      {suggestions.length > 0 && (
        <ul className="dropdown">
          {suggestions.map((item) => (
            <li
              key={item.id}
              onClick={() => handleSelect(item.title)}
            >
              {item.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}