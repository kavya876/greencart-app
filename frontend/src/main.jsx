import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Simulation from './pages/Simulation';

function App(){
  return (
    <BrowserRouter>
      <div style={{ fontFamily: 'Arial, sans-serif', padding: 20 }}>
        <header style={{ display:'flex', gap:12, alignItems:'center', marginBottom:20 }}>
          <h1>GreenCart Logistics</h1>
          <nav style={{ marginLeft:20 }}>
            <Link to="/" style={{ marginRight:10 }}>Dashboard</Link>
            <Link to="/simulation">Simulation</Link>
          </nav>
        </header>
        <Routes>
          <Route path="/" element={<Dashboard/>} />
          <Route path="/simulation" element={<Simulation/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App/>);
