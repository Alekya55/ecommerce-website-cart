// import { useEffect, useState } from "react";
// import "../../App.css";
// import { Heart } from "lucide-react";

// export default function Home({ cart, setCart }) {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       const res = await fetch("https://dummyjson.com/products?limit=100");
//       const data = await res.json();
//       setProducts(data.products);
//     };

//     fetchProducts();
//   }, []);

//   const AddCart = (product) => {
//     const exist = cart.find((item) => item.id === product.id);

//     if (exist) {
//       const updated = cart.map((item) =>
//         item.id === product.id
//           ? { ...item, qty: (item.qty || 1) + 1 }
//           : item
//       );
//       setCart(updated);
//     } else {
//       setCart([...cart, { ...product, qty: 1 }]);
          

//     }
    
//   };

//   return (
//     <div>
//       <div className="grid">
//         {products.map((item) => (
//           <div className="home-card" key={item.id}>
//             <Heart className="heart-icon" />
//             <img src={item.thumbnail} alt={item.title} />

//             <h3>{item.title}</h3>
//             <p className="price">${item.price}</p>

//             <button
//               className="add-cart"
//               onClick={() => AddCart(item)}
//             >
//               AddCart
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import "../../App.css";
import { Heart } from "lucide-react";

export default function Home({ cart, setCart }) {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch("https://dummyjson.com/products?limit=100");
      const data = await res.json();
      setProducts(data.products);
    };

    fetchProducts();
  }, []);

  const AddCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      const updated = cart.map((item) =>
        item.id === product.id
          ? { ...item, qty: (item.qty || 1) + 1 }
          : item
      );

      setCart(updated);
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }

    // Show message
    setMessage(`${product.title} added to cart`);

    // Hide message after 2 seconds
    setTimeout(() => {
      setMessage("");
    }, 1000);
  };

  return (
    <div>

      {message && (
        <div className="cart-message">
          {message}
        </div>
      )}

      <div className="grid">
        {products.map((item) => (
          <div className="home-card" key={item.id}>
            <Heart className="heart-icon" />

            <img src={item.thumbnail} alt={item.title} />

            <h3>{item.title}</h3>

            <p className="price">${item.price}</p>

            <button
              className="add-cart"
              onClick={() => AddCart(item)}
            >
              AddCart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}