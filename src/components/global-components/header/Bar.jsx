import React, { useContext } from "react";
import { AccountMenu } from "./AccountMenu";
import HeaderDropdownItems from "./HeaderDropdownItems";
import LanguageMenu from "../../../translation/LanguageMenu";
import LogoContent from "../LogoContent";
import FavoriteIcon from "./favorite-icon/FavoriteIcon";
import { Box } from "@mui/material";
import HeaderLinks from "./HeaderLinks";
import { NotificationMenu } from "./NotificationMenu";
import { ShowOnLogin } from "../../../protect/HiddenLink";
import { Context } from "../../../context/Context";


export const Bar = () => {
  const { user, i18n } = useContext(Context);
  return (
    <Box
     className="flex basic-menu m-2 flex-row justify-between items-center w-full"
     style={{
      direction: i18n.language === 'en' ? 'ltr' : 'ltr',
     }}
     >
      <LogoContent width="220px" />
      <Box className="flex flex-row items-center justify-end"
        style={{
          width: "60%",
        }}
      >
        <HeaderLinks />
        <HeaderDropdownItems />
        <AccountMenu />
        <ShowOnLogin>
          {
            user && !( user.role === "admin" || user.role === "author" || user.role === "superadmin" ) ? (
              <NotificationMenu />
            )
            : null
          }
        </ShowOnLogin>
        <FavoriteIcon />
        <LanguageMenu />
      </Box>
    </Box>
  );
};