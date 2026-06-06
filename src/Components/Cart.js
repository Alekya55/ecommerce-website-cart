// export default function Cart({ cart = [], setCart }) {
//   const removeItem = (id) => {
//     const updated = cart.filter((item) => item.id !== id);
//     setCart(updated);
//   };

//    const totalPrice = cart.reduce(
//     (total, item) => total + item.price * item.qty,
//     0
//   );

//   return (
//     <div>
//       <h2 className="cart-items"> Cart Items</h2>
//       {cart.length > 0 && (
//         <h2>Total Price: ${totalPrice}</h2>
//       )}

//       {cart.length === 0 ? (
//         <p className="cart-items">No items Added to cart</p>
//       ) : 
//       (

//         cart.map((item) => (
//         <div className="grid-items">
//           <div className="home-card" key={item.id}>
//             <img src={item.thumbnail} className="" />
//             <h4>{item.title}</h4>
//             <p className="price">${item.price}</p>
//             <p>Qty: {item.qty}</p>

//             <button  className="add-cart" onClick={() => removeItem(item.id)}>
//               Delete
//             </button>
//           </div>
//           </div>
//         ))
//       )  }
       
//     </div>
//   );
// }

export default function Cart({ cart = [], setCart }) {
  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const decreaseQty = (id) => {
  const updatedCart = cart.map((item) => {
    if (item.id === id) {
      return {
        ...item,
        qty:item.qty > 1 ? item.qty - 1 :1,
      };
    }
    return item;
  });

  setCart(updatedCart);
};

const increaseQty = (id) => {
  const updatedCart = cart.map((item) => {
    if (item.id === id) {
      return {
        ...item,
        qty: item.qty + 1,
      };
    }
    return item;
  });

  setCart(updatedCart);
};


  return (
    <div className="cart-container">
      <h2 className="cart-title">Cart Items</h2>

      {cart.length > 0 && (
        <h2 className="cart-total">Total Price: ${totalPrice}</h2>
      )}

      {cart.length === 0 ? (
        <p className="empty-cart-message">No items added to cart</p>
      ) : (
        <div className="cart-grid">
          {cart.map((item) => (
            <div className="cart-card" key={item.id}>
              <img src={item.thumbnail} alt={item.title} className="cart-image" />
              <h4 className="cart-item-title">{item.title}</h4>
              <p className="cart-item-price">${item.price}</p>
              <p className="cart-item-qty"><button className="incre-btn" onClick={()=>decreaseQty(item.id)} >-</button> {item.qty} <button className="incre-btn"  onClick={() => increaseQty(item.id)}>+</button></p>

              <button
                className="delete-btn"
                onClick={() => removeItem(item.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}