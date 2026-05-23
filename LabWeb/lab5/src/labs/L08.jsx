import React from 'react';
import PropTypes from 'prop-types';

import dylanImg from './img/Dylan.png';
import hendrixImg from './img/Hendrix.webp';
import mccartneyImg from './img/McCartney.webp';

const Hero = (props) => {
  return (
    <div className="container m-5">
      <h1 className="display-4">{props.title}</h1>
      <p className="lead">{props.description}</p>
      <a 
        className="btn btn-primary btn-lg" 
        href={props.buttonURL} 
        role="button"
        style={{
          backgroundColor: '#0056cc',
          borderColor: '#0056cc',
          color: 'white',
          fontWeight: 'bold',
          padding: '12px 24px',
          fontSize: '1rem'
        }}
      >
        {props.buttonLabel}
      </a>
    </div>
  );
};

Hero.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  buttonLabel: PropTypes.string,
  buttonURL: PropTypes.string
};

const Alert = (props) => {
  return (
    <div className="alert alert-danger" role="alert">
      {props.text}
    </div>
  );
};

Alert.propTypes = {
  text: PropTypes.string
};

const BootstrapCard = (props) => {
  return (
    <div className="card" style={{ 
      width: '18rem', 
      border: '1px solid #e5e5e5', 
      borderRadius: '4px', 
      overflow: 'hidden',
      fontFamily: 'sans-serif' 
    }}>
      <img 
        src={props.imageUrl} 
        className="card-img-top" 
        alt={props.title} 
        style={{ width: '100%', display: 'block' }} 
      />
      <div className="card-body" style={{ padding: '20px' }}>
        <h5 className="card-title" style={{ 
          fontSize: '1.25rem', 
          margin: '0 0 15px 0', 
          fontWeight: 'bold' 
        }}>
          {props.title}
        </h5>
        <p className="card-text" style={{ 
          fontSize: '0.95rem', 
          lineHeight: '1.5', 
          color: '#333',
          margin: '0 0 20px 0' 
        }}>
          {props.description}
        </p>
        <a 
          href={props.buttonUrl} 
          className="btn btn-primary" 
          style={{ 
            display: 'inline-block', 
            backgroundColor: '#007bff', 
            color: 'white', 
            padding: '8px 16px', 
            textDecoration: 'none', 
            borderRadius: '4px',
            fontSize: '0.9rem'
          }}
        >
          {props.buttonLabel}
        </a>
      </div>
    </div>
  );
};

BootstrapCard.propTypes = {
  title: PropTypes.string,
  imageUrl: PropTypes.string,
  description: PropTypes.string,
  buttonUrl: PropTypes.string,
  buttonLabel: PropTypes.string
};

function App() {
  return (
    <div style={{ padding: '40px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <Hero
        title="Welcome to react"
        description="React is the most popular rendering library in the world"
        buttonLabel="Go to the official website"
        buttonURL="https://reactjs.org/"
      />
      
      <h2 style={{ marginBottom: '30px' }}>Задание 08: Исполнители</h2>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '25px' }}>
        <BootstrapCard
          title="Bob Dylan"
          imageUrl={dylanImg}
          description="Bob Dylan (born Robert Allen Zimmerman, May 24, 1941) is an American singer-songwriter, author, and artist who has been an influential figure in popular music and culture for more than five decades."
          buttonUrl="https://en.wikipedia.org/wiki/Bob_Dylan"
          buttonLabel="Go to wikipedia"
        />
        
        <BootstrapCard
          title="Paul McCartney"
          imageUrl={mccartneyImg}
          description="Sir James Paul McCartney is an English singer, songwriter and musician who gained worldwide fame with the Beatles."
          buttonUrl="https://en.wikipedia.org/wiki/Paul_McCartney"
          buttonLabel="Learn more"
        />
        
        <BootstrapCard
          title="Jimi Hendrix"
          imageUrl={hendrixImg}
          description="James Marshall 'Jimi' Hendrix was an American guitarist, singer and songwriter. He is widely regarded as one of the most influential."
          buttonUrl="https://en.wikipedia.org/wiki/Jimi_Hendrix"
          buttonLabel="Read more"
        />
      </div>
    </div>
  );
}

export default App;