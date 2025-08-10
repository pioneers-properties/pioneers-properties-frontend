import React, { useRef, useEffect, useMemo, useCallback } from "react";
import { tokens } from "../../../theme";
import { useTheme, Box } from "@mui/material";
import { IoCloseSharp } from "react-icons/io5";
import { GoSearch } from "react-icons/go";
import { useTranslation } from "react-i18next";

export const SearchContainer = ({
  SearchChange,
  SearchValue,
  searchCloseHandle,
  openSearch,
  searchHeight,
  searchIconTop,
}) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { i18n } = useTranslation();
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const inputStyles = useMemo(
    () => ({
      position: "absolute",
      color: colors.grey[500],
      backgroundColor: colors.grey[900],
      width: "100%",
      height: searchHeight,
    }),
    [colors.grey, searchHeight]
  );

  const iconStyles = useMemo(
    () => ({
      color: colors.grey[500],
      right: i18n.language === "en" ? "5%" : "85%",
      top: searchIconTop,
    }),
    [colors.grey, i18n.language]
  );

  const handleSearchClose = useCallback(() => {
    searchCloseHandle();
  }, [searchCloseHandle]);

  return (
    <Box className="flex width-full justify-center search-input">
      <Box className="search-content">
        <input
          style={inputStyles}
          id="search-input"
          placeholder=""
          onChange={SearchChange}
          value={SearchValue}
          type="search"
          ref={inputRef}
        />
        {openSearch ? (
          <GoSearch style={iconStyles} id="search-icon" />
        ) : (
          <IoCloseSharp
            style={iconStyles}
            id="search-icon"
            onClick={handleSearchClose}
          />
        )}
      </Box>
    </Box>
  );
};
