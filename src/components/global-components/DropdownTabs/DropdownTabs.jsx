import React, { useContext, useEffect, useRef } from "react";
import autoAnimate from "@formkit/auto-animate";
import { Box } from '@mui/material';
import { ItemTabs } from "./ItemTabs";
import { Context } from "../../../context/Context";
import "./DropdownTabs.css";

const DropdownTabs = ({ items = [], orderState, toggleTabForAll, results, open, showMore, hideMore, content }) => {
  
  // Translation
  const { t, isLTR, colors } = useContext(Context);

  const parentRef = useRef();

  useEffect(() => {
    if (parentRef.current) {
      autoAnimate(parentRef.current);
    }
  }, [parentRef]);

  return (
    <Box ref={parentRef} className='flex flex-col justify-evenly items-center'>
      <button
        type="button"
        onClick={showMore} 
        aria-label="filterProperties" 
        className="select-item px-2 py-2 mr-2 rounded md:w-auto"
      >
        {content}
      </button>    
      <ul 
        style={{
          background: colors.grey[900],
          right: isLTR ? "18px": "",
          left: !isLTR ? "18px": "",
        }} 
        className={open ? "dropdown-menus flex flex-col justify-center items-center" : "dropdown-menus flex flex-col justify-center items-center dropdown-toggled"}
      >       
        <ItemTabs 
          itemClass={orderState === t("all") ? "dropdown-tabs dropdown-active-tabs" : "dropdown-tabs"}
          itemClick={() => {
            // Ensure items is defined and is an array
            const allItems = items || []; // Fallback to an empty array if items is undefined
            toggleTabForAll(allItems.length, t("all"), allItems);
            hideMore(); // Call hideMore when this tab is clicked
          }}
          itemTitle={t("all")}
        />
        {results}
      </ul>
    </Box>
  );
};

export default DropdownTabs;
