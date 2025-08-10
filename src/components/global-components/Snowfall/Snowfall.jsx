import React from 'react';
import './Snowfall.css';

const Snowfall = () => {
  const snowflakes = Array.from({ length: 100 }).map((_, index) => (
    <div key={index} className="snowflake">❄</div>
  ));

  return <div className="snowfall-container">{snowflakes}</div>;
};

export default Snowfall;