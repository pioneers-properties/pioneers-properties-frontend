import React, { useContext } from "react";
import Box from "@mui/material/Box";
import shortenText from "../shortenText";
import ActiveLink from "../active-link/ActiveLink";
import { Context } from "../../../context/Context";

const HeaderLinks = () => {
    // App Context
    const { i18n, activeNav, setActiveNav, mainLinks } = useContext(Context);
    return (
        <Box 
            style={{
                direction: i18n.language === 'en' ? 'ltr' : 'rtl',
            }}
            className="pages-links flex-row items-center justify-around w-100">
            {mainLinks.map((item, index) => (
                <ActiveLink
                    key={index}
                    clickHandling={() => {
                        setActiveNav(item.href);
                    }}
                    classN={
                        activeNav === item.href ? "active global-Link" : "global-Link"
                    }
                    href={item.href}
                    obj={shortenText(item.title, 16)} // Ensure item.title is a string
                />
            ))}
        </Box>
    );
};

export default HeaderLinks;
