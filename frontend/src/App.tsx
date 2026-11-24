import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="flex flex-col min-h-screen bg-[#FEF9EF] text-black font-sans selection:bg-[#FFE600] selection:text-black">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/cart" element={<Cart />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#FFFFFF',
                color: '#000000',
                border: '3px solid #000000',
                borderRadius: '8px',
                boxShadow: '4px 4px 0px 0px #000000',
                fontWeight: 700,
              },
              success: {
                iconTheme: {
                  primary: '#FFE600',
                  secondary: '#000000',
                },
              },
              error: {
                iconTheme: {
                  primary: '#FF6EA7',
                  secondary: '#000000',
                },
              },
            }}
          />
        </CartProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
