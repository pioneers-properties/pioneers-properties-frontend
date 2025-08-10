import React from "react";
import {Link} from "react-router-dom"

import "./ActiveLink.css"


const ActiveLink = ({obj, href, target, classN, clickHandling, linkArrow}) => {

  return (
          <Link 
              className={`${classN} flex flex-row justify-between items-center`}
              to={href} 
              target={target}
              underline="none" 
              onClick={clickHandling}>
            <span>{obj}</span>
            {linkArrow && <span className="link-arrow">{linkArrow}</span>}
          </Link>
  )
}

export default ActiveLink