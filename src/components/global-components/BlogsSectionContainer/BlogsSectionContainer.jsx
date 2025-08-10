import React, { useEffect, useState, useCallback } from "react";
import { useTheme, Box } from "@mui/material";
import { tokens } from "../../../theme";
import ItemsFilter from "../ItemsFilter";
import { useSelector } from "react-redux";
import { useContext } from "react";
import { Context } from "../../../context/Context";
import ReactPaginateContainer from "../ReactPaginateContainer";
import "./BlogsSectionContainer.css";

const BlogsSectionContainer = ({
  children,
  items,
  selectFilteredItems,
  setNumState,
  search,
  setSearch,
  categoryState,
  setCategoryState,
}) => {
  const { t, i18n, setCurrentBlogs } = useContext(Context);

  const [open, setOpen] = useState(true); // Dropdown
  const [orderState, setOrderState] = useState(()=> t("all")); // Initialize with translated "all"
  const [rotate, setRotate] = useState(false);
  const filteredItems = useSelector(selectFilteredItems);
  const [openItemsSearch, setOpenItemsSearch] = useState(true);
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [pageCount, setPageCount] = useState(0);
  const [itemOffset, setItemOffset] = useState(0);
  const itemsPerPage = 5;

  // Update current blogs and page count based on pagination
  useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    setCurrentBlogs(filteredItems.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(filteredItems.length / itemsPerPage));
  }, [itemOffset, itemsPerPage, filteredItems, setCurrentBlogs]);

  const handlePageClick = useCallback(
    (event) => {
      const newOffset = (event.selected * itemsPerPage) % filteredItems.length;
      setItemOffset(newOffset);
    },
    [filteredItems.length, itemsPerPage]
  );

  // Update categoryState and orderState based on language change
  useEffect(() => {
    const categoryKey = `category_${i18n.language}`;
    const translatedCategory = items.find(item => item[categoryKey] === categoryState)?.category;

    if (translatedCategory) {
      setCategoryState(translatedCategory);
    } else {
      setCategoryState(t("all")); // Reset to default if no match found
    }
    // Update orderState to the translated "all" when language changes
    setOrderState(t("all"));

  }, [i18n.language, categoryState, items, setCategoryState, t]);

  // Dropdown toggle logic
  const toggleTab = useCallback(
    (num, order, filterTap) => {

      // Update states accordingly
      setNumState(num);
      setOrderState(order);
      setCurrentBlogs(filterTap);
    },
    [setNumState, setOrderState, setCurrentBlogs]
  );

  // Logic for toggling "All" category
  const toggleTabForAll = useCallback(
    (num, order, filterTap) => {
      setNumState(num);
      setOrderState(order);
      setCurrentBlogs(filterTap);
    },
    [setNumState, setOrderState, setCurrentBlogs]
  );

  // Search logic
  const SearchChange = useCallback((e) => {
    setSearch(e.target.value);
  }, [setSearch]);

  useEffect(() => {
    setOpenItemsSearch(search === "");
  }, [search]);

  // Search handlers
  const searchCloseHandle = useCallback(() => {
    setSearch("");
    setOpenItemsSearch(true);
  }, [setSearch]);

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
      {/* Blog Search */}
      <section>
        <ItemsFilter 
          orderState={orderState}
          toggleTab={toggleTab}
          toggleTabForAll={toggleTabForAll}
          open={open}
          rotate={rotate}
          setRotate={setRotate}
          showMore={showMore}
          hideMore={hideMore}
          items={items}
          SearchChange={SearchChange}
          search={search}
          searchCloseHandle={searchCloseHandle}
          openItemsSearch={openItemsSearch}
          searchItems="search-blogs"
          placeholderItem="blog.searchBlogPlaceholder"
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

export default BlogsSectionContainer;
