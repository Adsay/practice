import logo from './logo.svg';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import { HomePage } from './pages/HomePage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderPage } from './pages/OrderPage';
import { TrackingPage } from './pages/TrackingPage';
import { useEffect, useState } from 'react';
import axios from 'axios'

function App() {
  const [cart, setCart] = useState([])
  useEffect(() => {
    axios.get('http://localhost:5000/api/cart-items?expand=product')
      .then((response) => {
        setCart(response.data)
      });
  }, [])

  return (
    <div className="App">
      <Routes>
        <Route index element={<HomePage cart={cart}/>} />
        <Route path="/checkout" element={<CheckoutPage cart={cart}/>} />
        <Route path="/orders" element={<OrderPage cart={cart}/>} />
        <Route path="/tracking" element={<TrackingPage />} />
      </Routes>
    </div>
  );
}

export default App;
