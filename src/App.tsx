import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { CartProvider } from './contexts/CartContext';
import { UserProvider } from './contexts/UserContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Clothes from './pages/Clothes';
import Design from './pages/Design';
import About from './pages/About';
import Account from './pages/Account';
import { AuthProvider } from './contexts/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <UserProvider>
        <LanguageProvider>
          <CartProvider>
            <Router>
              <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/clothes" element={<Clothes />} />
                  <Route path="/design" element={<Design />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/account" element={<Account />} />
                </Routes>
              </Layout>
            </Router>
          </CartProvider>
        </LanguageProvider>
      </UserProvider>
    </AuthProvider>
  );
}
