import React, { useEffect, useState } from 'react';
import axios from 'axios';
export default function Dashboard(){
  const [kpis, setKpis] = useState(null);
  useEffect(()=>{
    axios.get('/api/kpis_dummy').catch(()=>{}); // placeholder
  },[]);
  return (
    <div>
      <h2>Dashboard (Static)</h2>
      <p>This is a minimal frontend scaffold. Use the Simulation page to POST to backend /api/simulate.</p>
      <p>Backend base URL: same host (development proxy or run backend on port 4000).</p>
    </div>
  );
}
