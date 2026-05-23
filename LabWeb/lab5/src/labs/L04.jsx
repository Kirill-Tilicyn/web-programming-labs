import React from 'react';

function App() {
  const navlinkItems = [
    <li key="1" className="nav-item">
      <a className="nav-link" href="https://ru.wikipedia.org/wiki/%D0%97%D0%B0%D0%B3%D0%BB%D0%B0%D0%B2%D0%BD%D0%B0%D1%8F_%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%B8%D1%86%D0%B0?ysclid=mp6vgusofg328177368">Wikipedia</a>
    </li>,
    <li key="2" className="nav-item">
      <a className="nav-link" href="https://github.com/dashboard">Git Hub</a>
    </li>,
    <li key="3" className="nav-item">
      <a className="nav-link" href="https://music.yandex.ru/">Yandex Music</a>
    </li>,
    <li key="4" className="nav-item">
      <a className="nav-link" href="https://hd.kinopoisk.ru/profiles?retpath=%2F%3Fysclid%3Dmp6vlnpq90796688938&welcome=1">KinoPoisk</a>
    </li>,
    <li key="5" className="nav-item">
      <a className="nav-link" href="https://www.youtube.com/">YouTube</a>
    </li>
  ];
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>Задание 04: Массивы</h2>
      <h3>My top sites:</h3>
      <ul className="nav flex-column" style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '8px' }}>
        {navlinkItems}
      </ul>
    </div>
  );
}

export default App;
