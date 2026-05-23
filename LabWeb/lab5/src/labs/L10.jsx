import React from 'react';

const headerStyles = {
  fontSize: "16px",
  backgroundColor: "black",
  border: "1px solid yellow"
};

const BadgeBlue = {
  backgroundColor: "#0056cc",
  color: "white",
  border: "1px solid #003d99",
  borderRadius: "50%",
  width: "100px",
  height: "100px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "14px",
  fontWeight: "bold",
  margin: "10px"
};

const BadgeYellow = {
  backgroundColor: "#ffff00",
  color: "#000",
  border: "3px solid #ffcc00",
  borderRadius: "50%",
  width: "100px",
  height: "100px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "14px",
  fontWeight: "bold",
  margin: "10px"
};

const BadgeRed = {
  backgroundColor: "#dc3545",
  color: "white",
  border: "5px solid #c82333",
  borderRadius: "50%",
  width: "100px",
  height: "100px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "14px",
  fontWeight: "bold",
  margin: "10px"
};

const StyledHeader = () => {
  return <div style={headerStyles}>This is a header</div>;
};

const Badge = (props) => {
  return <div style={props.style}>{props.text}</div>;
};

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Задание 10: Стили</h2>
      
      <StyledHeader />
      
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Badge text="1" style={BadgeBlue} />
        <Badge text="2" style={BadgeYellow} />
        <Badge text="3" style={BadgeRed} />
      </div>
    </div>
  );
}

export default App;
