import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "@mui/material";
import { tokens } from "../../../theme";
import { SearchContainer } from "../../global-components/search-container/SearchContainer";

const SearchComponent = ({
  searchItems,
  closeSearch,
  searchVal,
  setSearchVal,
  openHeaderSearch,
  setOpenHeaderSearch,
  searchOpen,
  searchIconTop,
}) => {
  const [orderState, setOrderState] = useState("");

  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Memoize the filtered items to avoid recalculating on every render
  const filteredItems = useMemo(() => {
    return searchItems.filter((item) => {
      if (searchVal === "") {
        return null;
      } else if (item.name.toLowerCase().includes(searchVal.toLowerCase())) {
        return item;
      } else {
        return null;
      }
    });
  }, [searchItems, searchVal]);

  // Memoize the toggleTab function to avoid re-creating it on every render
  const toggleTab = useCallback((order) => {
    setOrderState(order);
  }, []);

  // Memoize the SearchChange function to avoid re-creating it on every render
  const SearchChange = useCallback(
    (e) => {
      setSearchVal(e.target.value);
    },
    [setSearchVal]
  );

  // Effect to handle openHeaderSearch state based on searchVal
  useEffect(() => {
    if (searchVal === "") {
      setOpenHeaderSearch(true);
    } else {
      setOpenHeaderSearch(false);
    }
  }, [searchVal, setOpenHeaderSearch]);

  // Memoize the searchCloseHandle function to avoid re-creating it on every render
  const searchCloseHandle = useCallback(() => {
    setSearchVal("");
    setOpenHeaderSearch(true);
  }, [setSearchVal, setOpenHeaderSearch]);

  return (
    <div>
      <div className="header-search h-full flex flex-row justify-center items-center">
        <SearchContainer
          style={{
            color: colors.grey[900],
          }}
          SearchChange={SearchChange}
          SearchValue={searchVal}
          searchCloseHandle={searchCloseHandle}
          openSearch={openHeaderSearch}
          searchIconTop="16px"
        />
        <span
          style={{
            color: colors.grey[500],
            backgroundColor: colors.grey[900],
          }}
          className={searchOpen ? "closeBtn btn closeBtn-active" : "btn closeBtn"}
          onClick={closeSearch}
          id="iconClose"
          title="close search"
        >
          x
        </span>
      </div>
      <ul
        className="search-results-list"
        style={{
          backgroundColor: colors.grey[900],
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "15px",
          position: "absolute",
          overflowY: "scroll",
          zIndex: "500",
          top: "40px",
        }}
      >
        {filteredItems.map((item, index) => (
          <li
            className={
              orderState === item.name
                ? "tabs-sections active-tabs-sections"
                : "tabs-sections"
            }
            onClick={closeSearch}
            key={index}
            id={item.id}
          >
            <Link onClick={() => toggleTab(item.name)} to={item.itemFiltered}>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchComponent;