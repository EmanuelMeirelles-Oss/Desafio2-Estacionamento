import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Navbar';
import CadastroPage from './CadastroPage';
import VagasPage from './VagasPage';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"         element={<Navigate to="/cadastro" replace />} />
        <Route path="/cadastro" element={<CadastroPage />} />
        <Route path="/vagas"    element={<VagasPage />} />
      </Routes>
    </>
  );
}
