import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Dashboard from './Components/Dashboard';
import SignupForm from './Components/SignupForm';
import Cart from './Components/Cart';
import ProductList from './Components/ProductList';
import Searchbar from './Components/Searchbar';
import Language from './Components/Language';
import { ChevronDown, ShoppingCart } from 'lucide-react';
import Layout from './Components/Layout';
import Home from './Components/Layoutcomponent/Home';   
import Sales from './Components/Layoutcomponent/Sales';
import CustomerService from './Components/Layoutcomponent/CustomerService';
import SignInFOM from './Components/SignInFom';
import { useEffect, useState } from 'react';

function App() {
    const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  return (
    <>
      <BrowserRouter>
        <nav className='nav'>
          <div className='left'>
             <Link to="/"> ECommerce</Link>

          </div>
          <div>
            <Searchbar></Searchbar>
          </div>
         
          <div className='right'>
                 <Link to="/language" className='language-en'>EN <ChevronDown className='down-arrow'/> </Link>
                 <Link to="/signupform">SignUp</Link>
                 <Link to="/productlist"> Saved</Link>
                 <Link to="/cart" className="shopping-cart-link">
                   <div className="cart-icon-wrapper">
                        <ShoppingCart className="Shopping-cart" />
                        <span className="cart-count">
                          {cart.reduce((total, item) => total + item.qty, 0)}
                        </span>
                    </div>

                    <span className="cart-text">Cart</span>
                 </Link>
          </div >
         
        </nav>

        <Layout></Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path='/language' element={<Language/>}/>
          <Route path="/signupform" element={<SignupForm />} />
          <Route path="/products/:query" element={<ProductList />} />
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
          <Route path='/home' element={<Home cart={cart} setCart={setCart} />}/>
          <Route path='/sales' element={<Sales/>}/>
          <Route path='/customerservies' element={<CustomerService/>}/>
          <Route path="/signinfom" element={<SignInFOM />} />

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
