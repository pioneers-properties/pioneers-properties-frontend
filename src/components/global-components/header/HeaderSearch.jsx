import React, { useMemo } from "react";
import { Box, IconButton, Tooltip, useTheme } from "@mui/material";
import { RiSearchEyeLine } from "react-icons/ri";
import { VscSearch } from "react-icons/vsc";
import SearchContent from "./SearchContent";
import { tokens } from "../../../theme";
import { IconComponent } from "./IconComponent";
import { t } from "i18next";

const HeaderSearch = ({
  searchIconDir,
  searchVal,
  setSearchVal,
  searchOpen,
  openSearch,
  closeSearch,
  openHeaderSearch,
  setOpenHeaderSearch,
}) => {
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Memoize the icon logic to avoid re-creating it on every render
  const searchIcon = useMemo(() => {
    return searchIconDir ? (
      <RiSearchEyeLine
        style={{
          color: colors.grey[500],
        }}
        id="iconSearch"
        onClick={openSearch}
        className="searchBtn cursor-pointer icon-q"
        fontSize="small"
      />
    ) : (
      <VscSearch
        style={{
          color: colors.grey[500],
        }}
        id="iconSearch"
        onClick={openSearch}
        className="searchBtn cursor-pointer icon-q"
        fontSize="small"
      />
    );
  }, [searchIconDir, colors.grey, openSearch]);

  // Memoize the props for SearchContent to avoid unnecessary re-renders
  const searchContentProps = useMemo(
    () => ({
      searchVal,
      setSearchVal,
      closeSearch,
      searchOpen,
      openHeaderSearch,
      setOpenHeaderSearch,
    }),
    [searchVal, setSearchVal, closeSearch, searchOpen, openHeaderSearch, setOpenHeaderSearch]
  );

  return (
    <Box>
      <Tooltip title={t("searchIcon")} placement="bottom" arrow>
        <IconButton>
          <IconComponent icon={searchIcon} />
        </IconButton>
      </Tooltip>
      <div
        className={searchOpen ? "searchBox-active searchBox" : "searchBox"}
        title="search"
      >
        <SearchContent {...searchContentProps} />
      </div>
    </Box>
  );
};

export default HeaderSearch;