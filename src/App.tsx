/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import DifferentiationPage from './pages/DifferentiationPage';
import OperationsPage from './pages/OperationsPage';
import DemandPage from './pages/DemandPage';
import MultiplierPage from './pages/MultiplierPage';
import PricingPage from './pages/PricingPage';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen bg-ivory">
        <Header onContactClick={openModal} />
        
        <Routes>
          <Route path="/" element={<Home onContactClick={openModal} />} />
          <Route path="/differentiation" element={<DifferentiationPage onContactClick={openModal} />} />
          <Route path="/operations" element={<OperationsPage onContactClick={openModal} />} />
          <Route path="/demand" element={<DemandPage onContactClick={openModal} />} />
          <Route path="/multiplier" element={<MultiplierPage onContactClick={openModal} />} />
          <Route path="/pricing" element={<PricingPage onContactClick={openModal} />} />
        </Routes>

        <Footer onContactClick={openModal} />
        
        <ContactModal isOpen={isModalOpen} onClose={closeModal} />
      </div>
    </Router>
  );
}
