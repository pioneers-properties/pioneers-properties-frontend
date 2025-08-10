import React, { useCallback, useState, useEffect } from 'react'
import ItemsFilter from '../ItemsFilter'
import { useTheme } from "@mui/material";
import { tokens } from "../../../theme";
import { useTranslation } from 'react-i18next';
import { useContext } from 'react';
import { Context } from '../../../context/Context';

const SelectItem = ({
    items,
    search,
    setSearch,
    setNumState,
    setPropertyTypeState,
    setRotate,
    rotate,
}) => {
    const {setCurrentItems} = useContext(Context);
    // Translation
    const { i18n } = useTranslation();
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    const [open, setOpen] = useState(true);
    // Dropdown
    const [orderState, setOrderState] = useState("all");
    // open items Search
    const [openItemsSearch, setOpenItemsSearch] = useState(true);

    // direction of web page
    const [searchIconDir, setSearchIconDir] = useState(true);

    // open search
    const [searchOpen, setSearchOpen] = useState(true);

    // direction of web page
    useEffect(() => {
        if(document.body.dir === "ltr") {
            setSearchIconDir(true);
        }
        else if(document.body.dir === "rtl") {
            setSearchIconDir(false);
        }
    }, [])
    

    // Search logic
    const SearchChange = useCallback((e) => {
      setSearch(e.target.value);
    }, []);

    // Search handlers
     const searchCloseHandle = useCallback(() => {
      setSearch("");
      setOpenItemsSearch(true);
    }, []);
    
    const openSearch = useCallback(() => {
      setSearchOpen(false);
    }, []);
    
    const closeSearch = useCallback(() => {
      setSearchOpen(true);
      setSearch("");
      setOpenItemsSearch(true);
    }, []);
    
    // Show/hide dropdown
    const showMore = useCallback(() => {
      setOpen(!open);
      setRotate(!rotate);
    }, [open, rotate]);
    
    const hideMore = useCallback(() => {
      setOpen(true);
      setRotate(false);
    }, []);

      // Dropdown toggle logic
      const toggleTab = useCallback(
        (propertyType, propertyType_ar, num, order, filterTap) => {
          // Determine the translated propertyType based on the current language
          const translatedPropertyType = i18n.language === "en" ? propertyType : propertyType_ar;
      
          // Update states accordingly
          setPropertyTypeState(translatedPropertyType);
          setNumState(num);
          setOrderState(order);
          setCurrentItems(filterTap);
        },
        [i18n.language, setPropertyTypeState, setNumState, setOrderState, setCurrentItems] // Added dependencies for better reactivity
      );
      
    // Logic for toggling "All" propertyType
    const toggleTabForAll = useCallback(
    (propertyType, num, order, filterTap) => {
        setPropertyTypeState(propertyType); // Set propertyType to "All" or "كل"
        setNumState(num);
        setOrderState(order);
        setCurrentItems(filterTap);
    },
    [setPropertyTypeState, setNumState, setOrderState, setCurrentItems] // Added dependencies
    );
  return (
    <>
       <ItemsFilter 
          orderState={orderState}
          toggleTab={toggleTab}
          toggleTabForAll={toggleTabForAll}
          open={open}
          rotate={rotate}
          showMore={showMore}
          hideMore={hideMore}
          items={items}
          searchOpen={searchOpen}
          SearchChange={SearchChange}
          search={search}
          searchCloseHandle={searchCloseHandle}
          openItemsSearch={openItemsSearch}
          searchIconDir={searchIconDir}
          openSearch={openSearch}
          closeSearch={closeSearch}
          colors={colors}
        />
    </>
  )
}

export default SelectItem
