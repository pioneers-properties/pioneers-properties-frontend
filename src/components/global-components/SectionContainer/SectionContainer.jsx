import React, { useEffect, useState, useCallback } from "react";
import { useTheme, Box } from "@mui/material";
import { tokens } from "../../../theme";
import ItemsFilter from "../ItemsFilter";
import { useSelector } from "react-redux";
import { useContext } from "react";
import { Context } from "../../../context/Context";
import ReactPaginateContainer from "../ReactPaginateContainer";


const SectionContainer = ({
  children,
  items,
  selectFilteredItems,
  search,
  setSearch,
  setNumState,
  categoryState,
  setCategoryState,
}) => {
  const {t, i18n, setCurrentVideos, orderVideoState, setOrderVideoState} = useContext(Context);
  const [open, setOpen] = useState(true);
  const [rotate, setRotate] = useState(false);
  
  const filteredItems = useSelector(selectFilteredItems);
  
  // open items Search
  const [openItemsSearch, setOpenItemsSearch] = useState(true);

  // direction of web page
  const [searchIconDir, setSearchIconDir] = useState(true);

  // open search
  const [searchOpen, setSearchOpen] = useState(true);
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [pageCount, setPageCount] = useState(0);
  const [itemOffset, setItemOffset] = useState(0);

  const itemsPerPage = 5;

  // Update current blogs and page count based on pagination
  useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    setCurrentVideos(filteredItems.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(filteredItems.length / itemsPerPage));
  }, [itemOffset, itemsPerPage, filteredItems, setCurrentVideos]);

  const handlePageClick = useCallback(
    (event) => {
      const newOffset = (event.selected * itemsPerPage) % filteredItems.length;
      setItemOffset(newOffset);
    },
    [filteredItems.length, itemsPerPage]
  );

  // End Pagination

  useEffect(() => {
    // Reset categoryState to default if it is already the default value
    if (categoryState === t("all")) {
      setCategoryState(t("all"));
      return; // Exit early if the default value is set
    }

    // Determine the appropriate category based on the current language
    const categoryKey = `category_${i18n.language}`;
    const translatedCategory = items.find(item => item[categoryKey] === categoryState)?.category;

    if (translatedCategory) {
      setCategoryState(translatedCategory);
    }
  }, [i18n.language, categoryState, items, setCategoryState, t]);

  // Dropdown toggle logic
  const toggleTab = useCallback(
    (num, order, filterTap) => {

      // Update states accordingly
      setNumState(num);
      setOrderVideoState(order);
      setCurrentVideos(filterTap);
    },
    [setNumState, setOrderVideoState, setCurrentVideos]
  );

  // Logic for toggling "All" category
  const toggleTabForAll = useCallback(
    (num, order, filterTap) => {
      setNumState(num);
      setOrderVideoState(order);
      setCurrentVideos(filterTap);
    },
    [setNumState, setOrderVideoState, setCurrentVideos]
  );


 // Search logic
 const SearchChange = useCallback((e) => {
  setSearch(e.target.value);
}, []);


useEffect(()=>{
  if(search == "") {
    setOpenItemsSearch(true);
  }
  else {
    setOpenItemsSearch(false);
  }
}, [search]);


// direction of web page
useEffect(() => {
    if(document.body.dir === "ltr") {
        setSearchIconDir(true);
    }
    else if(document.body.dir === "rtl") {
        setSearchIconDir(false);
    }
}, [])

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


  return (
     <Box className="section-container flex flex-col items-center justify-center w-full">
        {/* Search */}
        <section>
          <ItemsFilter 
            orderState={orderVideoState}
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
            searchItems="search-videos"
            placeholderItem="video.searchVideoPlaceholder"
          />
        </section>
        <Box className="w-full">
          {children}
        </Box>
      {/* Pagination */}
      {
        pageCount > 1 ?
        <ReactPaginateContainer
          handlePageClick={handlePageClick}
          pageCount={pageCount}
          colors={colors}
        />
        :
        <ReactPaginateContainer
          handlePageClick={handlePageClick}
          pageCount={5}
          colors={colors}
        />
      }
    </Box>
  );
};

export default SectionContainer;