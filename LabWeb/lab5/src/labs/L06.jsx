import React from 'react';

function App() {
  const planets = ['Mars', 'Venus', 'Jupiter', 'Earth', 'Saturn', 'Neptune'];

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Список планет</h1>
      
      <ul>
        {planets.map((planet, index) => (
          <li key={index}>
            {planet}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;