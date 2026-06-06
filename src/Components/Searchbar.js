// import { useState } from 'react';
// import '../App.css';
// import { Search } from 'lucide-react';

// export default function Searchbar(){
    
//     return(
//         <>
//         <div className="searchbar">
//             <input placeholder="search" 
//                  className="input-feild"
//                 type='text'>
//             </input>
//               <Search  className='search-icon'/>
//         </div>
//         </>
//     )
// }

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { Search } from "lucide-react";

export default function Searchbar() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  const navigate = useNavigate();

  // fetch all products once
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // live dropdown search
  const handleChange = (value) => {
    setQuery(value);
  

    if (value.trim() === "") {
      setSuggestions([]);
      return;
    }

    const filtered = products.filter((item) =>
      item.title.toLowerCase().includes(value.toLowerCase())
    );

    setSuggestions(filtered.slice(0, 6)); // Amazon-like limit
  };

  // click suggestion → go new page
  const handleSelect = (text) => {
    setQuery(text);
      setSuggestions([]);

    navigate(`/products/${text}`);
  };

  return (
    <div className="searchbar" style={{ position: "relative" }}>
      <input
        className="input-feild"
        placeholder="Search Amazon-like products..."
        value={query}
        onChange={(e) => handleChange(e.target.value)}
      />

      <Search className="search-icon" />

      {/* DROPDOWN */}
      {suggestions.length > 0 && (
        <ul className="dropdown">
          {suggestions.map((item) => (
            <li key={item.id} onClick={() => handleSelect(item.title)}>
              {item.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}