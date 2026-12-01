import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import EstorellaPage from './estorella/EstorellaPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<EstorellaPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
