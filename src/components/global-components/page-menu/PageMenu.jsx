import React from "react";
import Topbar from "../top-bar/Topbar";
import "./pageMenu.css";

const PageMenu = ({children, firstLinkNav, firstTitleNav, secondLinkNav, secondTitleNav}) => {
  
  return (
    <div className="registeration-content mt-2 flex flex-col justify-center">
        <Topbar
          firstLinkNav={firstLinkNav} 
          firstTitleNav={firstTitleNav} 
          secondLinkNav={secondLinkNav} 
          secondTitleNav={secondTitleNav} 
          />
        <div className="auth-content">
          {children}
        </div>
    </div>
  );
};

export default PageMenu;