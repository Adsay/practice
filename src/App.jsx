import logo from './logo.svg';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import { HomePage } from './pages/HomePage';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/checkout" element={<div>This is a sample checkout</div>} />
      </Routes>
    </div>
  );
}

export default App;
