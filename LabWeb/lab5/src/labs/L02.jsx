import React from 'react';

function App() {
  const customer = {
    first_name: "Bob",
    last_name: "Dylan",
    age: 55,
    city: "Perm",
    email: "bobDylan@gmail.com",
    phone: "+78005553535"
  };
  
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Задание 02: Рендеринг объектов</h2>
      <h1>My name is {customer.first_name}</h1>
      <h2>My last name is {customer.last_name}</h2>
      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
        <p><strong>Age:</strong> {customer.age} years</p>
        <p><strong>City:</strong> {customer.city}</p>
        <p><strong>Email:</strong> {customer.email}</p>
        <p><strong>Phone:</strong> {customer.phone}</p>
      </div>
    </div>
  );
}

export default App;
