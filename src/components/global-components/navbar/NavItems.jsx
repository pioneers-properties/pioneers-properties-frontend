import React from 'react';
import { Link } from "react-router-dom";

const NavItems = ({ titleItem, hrefItem, clickItem, classItem, styleItem }) => {
  
  return (
      <Link 
        className={`navLink ${classItem}`}
        to={hrefItem} 
        underline="none" 
        onClick={clickItem}
        style={styleItem}
      >
        <span className="mt-1">
          {titleItem}
        </span>
      </Link>
  );
}

export default NavItems;