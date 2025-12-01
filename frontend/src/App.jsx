import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';

import MakeupProducts from './pages/Categories/MakeUp/MakeupProducts';
import MakeUpCategories from './pages/Categories/MakeUp/MakeUpCategories';

import SkinCategories from './pages/Categories/Skin/SkinCategories';
import SkinProducts from './pages/Categories/Skin/SkinProducts';

import Home from './pages/Home';
import "./App.css";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Makeup */}
          <Route path="/makeup" element={<MakeUpCategories />} />
          <Route path="/makeup-products/:categoryName?" element={<MakeupProducts />} />
          <Route path="/makeup-products" element={<Navigate to="/makeup-products/all" replace />} />

          {/* Skincare */}
          <Route path="/skincare" element={<SkinCategories />} />
          <Route path="/skincare-products/:categoryName?" element={<SkinProducts />} />
          <Route path="/skincare-products" element={<Navigate to="/skincare-products/all" replace />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;
