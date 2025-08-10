import React, { useContext } from "react";
import "./header.css";
import { Box } from "@mui/material";
import { Bar } from "./Bar";
import { Context } from "../../../context/Context";

const Header = ({ headerClass }) => {
  const {colors} = useContext(Context);

  return (
    <header
      style={{
        background: colors.grey[900],
      }}
      className={`${headerClass} flex flex-col justify-between items-center`}
    >
      <Box className="header__container flex flex-row justify-between items-center">
        <Bar />
      </Box>
    </header>
  );
};

export default Header;