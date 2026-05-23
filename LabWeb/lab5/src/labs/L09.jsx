import React from 'react';
import PropTypes from 'prop-types';
import 'bootstrap/dist/css/bootstrap.min.css';

const Alert = (props) => {
  if (props.show === false) {
    return null;
  }

  const colorClasses = {
    'red': 'alert-danger',
    'yellow': 'alert-warning',
    'green': 'alert-success'
  };

  const alertStyles = {
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '15px'
  };

  return (
    <div className={`alert ${colorClasses[props.color]}`} role="alert" style={alertStyles}>
      {props.text}
    </div>
  );
};

Alert.propTypes = {
  show: PropTypes.bool,
  text: PropTypes.string,
  color: PropTypes.string
};

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Задание 9: Условный рендеринг</h2>
      
      <Alert 
        text="OMG! Something really bad has happened!" 
        color="red" 
        show={true} 
      />
      
      <Alert 
        text="Well, it is not that bad after all!" 
        color="yellow" 
        show={true} 
      />
      
      <Alert 
        text="I am supposed to be green" 
        color="green" 
        show={true} 
      />
    </div>
  );
}

export default App;
