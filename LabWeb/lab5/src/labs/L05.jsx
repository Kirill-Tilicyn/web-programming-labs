import React from 'react';

function App() {
  const animals = ['Horse', 'Turtle', 'Elephant', 'Monkey'];
  
  const moreAnimals = [
    { label: 'Lion' },
    { label: 'Panda' },
    { label: 'Giraffe' },
    { label: 'Koala' }
  ];

  const animalsInHTML = animals.map((animal, index) => (
    <li key={index} style={{ padding: '5px 0' }}>{animal}</li>
  ));
  
  const moreAnimalsInHTML = moreAnimals.map((animal, index) => (
    <li key={index} style={{ padding: '5px 0' }}>{animal.label}</li>
  ));
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>Задание 05: Map для массивов</h2>
      
      <div style={{ marginBottom: '30px' }}>
        <h3>Animals (strings):</h3>
        <ul style={{ padding: '15px', borderRadius: '8px' }}>
          {animalsInHTML}
        </ul>
      </div>

      <div>
        <h3>More Animals (objects):</h3>
        <ul style={{ padding: '15px', borderRadius: '8px' }}>
          {moreAnimalsInHTML}
        </ul>
      </div>
    </div>
  );
}

export default App;
