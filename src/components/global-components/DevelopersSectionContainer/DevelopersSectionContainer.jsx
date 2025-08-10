import React, { useEffect, useState, useCallback } from "react";
import { useTheme, Box } from "@mui/material";
import { tokens } from "../../../theme";
import { useSelector } from "react-redux";
import { useContext } from "react";
import { Context } from "../../../context/Context";
import ReactPaginateContainer from "../ReactPaginateContainer";
import { FiSearch } from "react-icons/fi";
import DeveloperNameFilter from "../filtering-components/DeveloperNameFilter";


const DevelopersSectionContainer = ({
  children,
  selectFilteredItems,
  setCurrentDevelopers,
  search,
  setSearch,
  items,
}) => {
  const {t, isLTR, i18n, developerOrderState, setDeveloperOrderState, setStatusNumState} = useContext(Context);
  
  const filteredItems = useSelector(selectFilteredItems);
  const [developerOpen, setDeveloperOpen] = useState(true);
  const [developerRotate, setDeveloperRotate] = useState(false);
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [pageCount, setPageCount] = useState(0);
  const [itemOffset, setItemOffset] = useState(0);

  const itemsPerPage = 4; // Adjusted to show pagination for smaller datasets

  // Update current blogs and page count based on pagination
  useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    setCurrentDevelopers(Array.isArray(filteredItems) ? filteredItems.slice(itemOffset, endOffset) : []);
    setPageCount(Array.isArray(filteredItems) ? Math.ceil(filteredItems.length / itemsPerPage) : 0);
  }, [itemOffset, itemsPerPage, filteredItems, setCurrentDevelopers, pageCount]);

  const handlePageClick = useCallback(
    (event) => {
      const newOffset = (event.selected * itemsPerPage) % filteredItems.length;
      setItemOffset(newOffset);
    },
    [filteredItems.length, itemsPerPage]
  );

  // End Pagination

 // Search logic
 const SearchChange = useCallback((e) => {
  setSearch(e.target.value);
}, [setSearch]);

  const toggleDeveloperOption = useCallback((num, order, filtered) => {
    setStatusNumState(num);
    setDeveloperOrderState(order);
    setCurrentDevelopers(filtered);
  }, [setDeveloperOrderState, setStatusNumState, setCurrentDevelopers]);

  const toggleDeveloperForAll = useCallback((num, order, filtered) => {
    setStatusNumState(num);
    setDeveloperOrderState(order);
    setCurrentDevelopers(filtered);
  }, [ setDeveloperOrderState, setStatusNumState, setCurrentDevelopers]);


  // Update setState for order states when language changes
  useEffect(() => {
    setDeveloperOrderState(t("all"));
  }, [i18n.language, setDeveloperOrderState, t]);
  
  const showDeveloperMore = useCallback(() => {
    setDeveloperOpen(!developerOpen);
    setDeveloperRotate(!developerRotate);
  }, [developerOpen, developerRotate]);

  const hideDeveloperMore = useCallback(() => {
    setDeveloperOpen(true);
    setDeveloperRotate(false);
  }, []);


  return (
     <Box className="section-container flex flex-col items-center justify-center w-full">
        {/* Search */}
        <div className="flex flex-row items-center justify-center w-full">
          <form
            className="flex flex-row justify-between items-center w-96"
            onSubmit={(e) => e.preventDefault()}
            role="search"
            style={{ direction: !isLTR ? 'ltr' : 'rtl' }}
          >
            <input
              id="search-developer-name"
              type="text"
              value={search}
              onChange={SearchChange}
              placeholder={t("property.searchDeveloperPlaceholder")}
              className={`flex-1 border ${!isLTR ? 'rounded-l ml-1' : 'rounded-r mr-1'} px-2 py-2 focus:outline-none focus:ring-2 focus:ring-primary`}
              aria-label="Search developer name"
              style={{
                backgroundColor: colors.grey[900],
                color: colors.grey[500],
                direction: isLTR ? 'ltr' : 'rtl',
              }}
            />
            <span className={`item-search-button px-3 py-2 ${!isLTR ? 'rounded-r mr-1' : 'rounded-l'}`}><FiSearch fontSize="22" /> </span>
          </form>
          <DeveloperNameFilter {...{ toggleDeveloperOption, developerOrderState: developerOrderState, toggleDeveloperForAll, open: developerOpen, showMore: showDeveloperMore, hideMore: hideDeveloperMore, items, rotate: developerRotate, optionTitle: t("selectDeveloperOption") }} />
        </div>
        <Box className="w-full">
          {children}
        </Box>
      {/* Pagination */}
      {
        pageCount >= 1 && (
          <ReactPaginateContainer
            handlePageClick={handlePageClick}
            pageCount={pageCount}
            colors={colors}
          />
        )
      }
    </Box>
  );
};

export default DevelopersSectionContainer;