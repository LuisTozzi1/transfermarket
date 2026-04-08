import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import './index.css';
import Header from './components/Header';
import Footer from './components/Footer';
import ListaJogadores from './pages/ListaJogadores';
import DetalheJogador from './pages/DetalheJogador';
import NovoJogador from './pages/NovoJogador';
import Sobre from './pages/Sobre';

function AlertFromState() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.deleted || location.state?.created) {
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  return null;
}

function AppLayout() {
  return (
    <>
      <Header />
      <AlertFromState />
      <main style={{ minHeight: 'calc(100vh - 130px)' }}>
        <Routes>
          <Route path="/" element={<ListaJogadores />} />
          <Route path="/jogadores/:id" element={<DetalheJogador />} />
          <Route path="/novo" element={<NovoJogador />} />
          <Route path="/sobre" element={<Sobre />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
