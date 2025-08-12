import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import Suppliers from './components/Suppliers';
import TradeServices from './components/TradeServices';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Suppliers />
      <TradeServices />
      <Footer />
    </div>
  );
}

export default App;