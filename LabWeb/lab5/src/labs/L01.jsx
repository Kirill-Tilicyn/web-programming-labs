import React from 'react';

function App() {
  let name = "Kirill";
  let age = 22;
  let city = "Yoshkar-Ola";
  
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Задание 01: Базовый рендеринг</h2>
      <p>
        <span>{name} is <strong>{age}</strong> years old</span>
      </p>
      <p>
        I live in the city of: <strong>{city}</strong>
      </p>
    </div>
  );
}

export default App;
