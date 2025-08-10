import React, { useEffect, useState, useCallback } from "react";
import { useTheme, Box, Tooltip } from "@mui/material";
import { tokens } from "../../../theme";
import { useSelector } from "react-redux";
import { useContext } from "react";
import { Context } from "../../../context/Context";
import ReactPaginateContainer from "../ReactPaginateContainer";
import FilterListIcon from '@mui/icons-material/FilterList';
import ListingFilter from "../listing-rest-filter/ListingRestFilter";
import { FiSearch } from "react-icons/fi";
import ProjectOptionFilter from "../filtering-components/ProjectOptionFilter";

const ProjectsSectionContainer = ({
  children,
  selectFilteredItems,
  items,
  setCurrentItems,
  search,
  setSearch,
  handleApplyFilters,
}) => {
  const {
    t, i18n, 
    isLTR,
    itemOrderState, setItemOrderState, setItemNumState,
    statusOrderState, setStatusOrderState,
    setOptionNumState, setStatusNumState,
    optionOrderState, setOptionOrderState, developerOrderState, setDeveloperOrderState,
  } = useContext(Context);

  const [showFilter, setShowFilter] = useState(false);
  const [openItemsSearch, setOpenItemsSearch] = useState(true);
  const [open, setOpen] = useState(true);
  const [rotate, setRotate] = useState(false);
  const [developerOpen, setDeveloperOpen] = useState(true);
  const [developerRotate, setDeveloperRotate] = useState(false);
  const [optionOpen, setOptionOpen] = useState(true);
  const [optionRotate, setOptionRotate] = useState(false);
  const [statusOpen, setStatusOpen] = useState(true);
  const [statusRotate, setStatusRotate] = useState(false);

  const filteredItems = useSelector(selectFilteredItems);
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [pageCount, setPageCount] = useState(0);
  const [itemOffset, setItemOffset] = useState(0);
  const itemsPerPage = 5;

  // ✅ Safe pagination setup
  useEffect(() => {
    if (Array.isArray(filteredItems)) {
      const endOffset = itemOffset + itemsPerPage;
      setCurrentItems(filteredItems.slice(itemOffset, endOffset));
      setPageCount(Math.ceil(filteredItems.length / itemsPerPage));
    } else {
      setCurrentItems(null); // No filtering applied
      setPageCount(0);
    }
  }, [itemOffset, itemsPerPage, filteredItems, setCurrentItems]);

  const handlePageClick = useCallback(
    (event) => {
      if (!filteredItems || filteredItems.length === 0) return;
      const newOffset = (event.selected * itemsPerPage) % filteredItems.length;
      setItemOffset(newOffset);
    },
    [filteredItems, itemsPerPage]
  );

  // Handlers for search + filters (unchanged from your code)
  const toggleTab = useCallback((num, order, filtered) => {
    setItemNumState(num);
    setItemOrderState(order);
    setCurrentItems(filtered);
    setShowFilter((prev) => !prev);
  }, [setItemNumState, setItemOrderState, setCurrentItems]);

  const toggleTabForAll = useCallback((num, order, filtered) => {
    setItemNumState(num);
    setItemOrderState(order);
    setCurrentItems(filtered);
    setShowFilter((prev) => !prev);
  }, [setItemNumState, setItemOrderState, setCurrentItems]);

  const toggleOption = useCallback((num, order, filtered) => {
    setOptionNumState(num);
    setOptionOrderState(order);
    setCurrentItems(filtered);
    setShowFilter((prev) => !prev);
  }, [setOptionNumState, setOptionOrderState, setCurrentItems]);

  const toggleOptionForAll = useCallback((num, order, filtered) => {
    setOptionNumState(num);
    setOptionOrderState(order);
    setCurrentItems(filtered);
    setShowFilter((prev) => !prev);
  }, [setOptionNumState, setOptionOrderState, setCurrentItems]);

  const toggleStatus = useCallback((num, order, filtered) => {
    setStatusNumState(num);
    setStatusOrderState(order);
    setCurrentItems(filtered);
    setShowFilter((prev) => !prev);
  }, [setStatusNumState, setStatusOrderState, setCurrentItems]);

  const toggleStatusForAll = useCallback((num, order, filtered) => {
    setStatusNumState(num);
    setStatusOrderState(order);
    setCurrentItems(filtered);
    setShowFilter((prev) => !prev);
  }, [setStatusNumState, setStatusOrderState, setCurrentItems]);

  
  const toggleDeveloperOption = useCallback((num, order, filtered) => {
    setStatusNumState(num);
    setDeveloperOrderState(order);
    setCurrentItems(filtered);
    setShowFilter((prev) => !prev);
  }, [setDeveloperOrderState, setStatusNumState, setCurrentItems]);

  const toggleDeveloperForAll = useCallback((num, order, filtered) => {
    setStatusNumState(num);
    setDeveloperOrderState(order);
    setCurrentItems(filtered);
    setShowFilter((prev) => !prev);
  }, [setDeveloperOrderState, setStatusNumState, setCurrentItems]);


  // Update setState for order states when language changes
  useEffect(() => {
    setDeveloperOrderState(t("all"));
    setStatusOrderState(t("all"));
    setItemOrderState(t("all"));
    setOptionOrderState(t("all"));
  }, [i18n.language, setDeveloperOrderState, setStatusOrderState, setItemOrderState, setOptionOrderState, t]);


  const SearchChange = useCallback((e) => setSearch(e.target.value), [setSearch]);

  useEffect(() => {
    setOpenItemsSearch(search === "");
  }, [search]);

  const searchCloseHandle = useCallback(() => {
    setSearch("");
    setOpenItemsSearch(true);
  }, []);

  const showMore = useCallback(() => {
    setOpen(!open);
    setRotate(!rotate);
  }, [open, rotate]);

  const hideMore = useCallback(() => {
    setOpen(true);
    setRotate(false);
  }, []);

  const showOptionMore = useCallback(() => {
    setOptionOpen(!optionOpen);
    setOptionRotate(!optionRotate);
  }, [optionOpen, optionRotate]);

  const hideOptionMore = useCallback(() => {
    setOptionOpen(true);
    setOptionRotate(false);
  }, []);

  const showStatusMore = useCallback(() => {
    setStatusOpen(!statusOpen);
    setStatusRotate(!statusRotate);
  }, [statusOpen, statusRotate]);

  const hideStatusMore = useCallback(() => {
    setStatusOpen(true);
    setStatusRotate(false);
  }, []);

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
      <span className="font-semibold text-lg mx-2" style={{ color: colors.grey[500] }}>
        {t("filterProjects")}
      </span>

      {/* Search & Filter Trigger */}
      <div className="flex flex-row w-full items-center justify-center">
        <form
          className="flex flex-row justify-between items-center w-96"
          onSubmit={(e) => e.preventDefault()}
          role="search"
          style={{ direction: !isLTR ? 'ltr' : 'rtl' }}
        >
          <input
            id="search-projects"
            type="text"
            value={search}
            onChange={SearchChange}
            placeholder={t("project.searchProjectPlaceholder")}
            className={`flex-1 border ${!isLTR ? 'rounded-l ml-1' : 'rounded-r mr-1'} px-2 py-2 focus:outline-none focus:ring-2 focus:ring-primary`}
            aria-label="Search items"
            style={{
              backgroundColor: colors.grey[900],
              color: colors.grey[500],
              direction: isLTR ? 'ltr' : 'rtl',
            }}
          />
          <span className={`item-search-button px-3 py-2 ${!isLTR ? 'rounded-r mr-1' : 'rounded-l'}`}>
            <FiSearch fontSize="22" />
          </span>
        </form>
        <Tooltip
          onClick={() => setShowFilter((prev) => !prev)}
          title={t("filterProjects")}
          arrow placement="top"
        >
          <button
            aria-label="filterProjects"
            className="select-item px-2 py-2 m-1 rounded md:w-auto"
          >
            <FilterListIcon />
          </button>
        </Tooltip>
      </div>

      {/* Filter Panel */}
      {showFilter && (
        <Box className="w-full flex items-center justify-center relative" style={{ direction: !isLTR ? 'ltr' : 'rtl' }}>
          <ListingFilter
            toggleTab={toggleTab}
            toggleTabForAll={toggleTabForAll}
            toggleOption={toggleOption}
            toggleOptionForAll={toggleOptionForAll}
            toggleStatus={toggleStatus}
            toggleStatusForAll={toggleStatusForAll}
            showStatusMore={showStatusMore}
            hideStatusMore={hideStatusMore}
            open={open}
            rotate={rotate}
            optionRotate={optionRotate}
            optionOpen={optionOpen}
            showMore={showMore}
            hideMore={hideMore}
            showOptionMore={showOptionMore}
            hideOptionMore={hideOptionMore}
            items={items}
            SearchChange={SearchChange}
            search={search}
            searchCloseHandle={searchCloseHandle}
            openItemsSearch={openItemsSearch}
            itemOrderState={itemOrderState}
            statusOrderState={statusOrderState}
            optionOrderState={optionOrderState}
            statusOpen={statusOpen}
            statusRotate={statusRotate}
            onApplyFilters={handleApplyFilters}
            setShowFilter={setShowFilter}
            typeTitle={t("selectProjectType")}
            statusTitle={t("selectStatus")}

            toggleDeveloperOption={toggleDeveloperOption}
            developerOrderState = {developerOrderState}
            toggleDeveloperForAll = {toggleDeveloperForAll}
            developerOpen = {developerOpen}
            showDeveloperMore = {showDeveloperMore}
            hideDeveloperMore = {hideDeveloperMore}
            developerRotate = {developerRotate}
            optionTitle={t("selectDeveloperOption")}
            optionContent={
              <ProjectOptionFilter
                toggleOption={toggleOption}
                itemOrderState={optionOrderState}
                toggleOptionForAll={toggleOptionForAll}
                open={optionOpen}
                showMore={showOptionMore}
                hideMore={hideOptionMore}
                items={items}
                rotate={optionRotate}
                optionTitle={t("selectOption")}
              />
            }
          />
        </Box>
      )}

      {/* Render Items */}
      {children}

      {/* Pagination */}
      {pageCount > 1 && (
        <ReactPaginateContainer
          handlePageClick={handlePageClick}
          pageCount={pageCount}
          colors={colors}
        />
      )}
    </Box>
  );
};

export default ProjectsSectionContainer;
