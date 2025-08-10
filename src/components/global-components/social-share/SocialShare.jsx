import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FacebookShareButton, TwitterShareButton, LinkedinShareButton, FacebookIcon, TwitterIcon, LinkedinIcon } from 'react-share';
import { Share } from "@mui/icons-material";
import { Menu, MenuItem } from '@mui/material';
import "./SocialShare.css";
import { tokens } from "../../../theme";
import { useTheme, Tooltip } from '@mui/material';

const SocialShare = ({ item }) => {
    // State for menu anchor
    const [anchorEl, setAnchorEl] = useState(null);
    // Translation
    const { i18n, t } = useTranslation();
    const title = item?.name ? (i18n.language === 'en' ? item.name : item.name_ar) : '';

    // Theme Colors Mode
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    const itemUrl = window.location.href; // Replaced itemUrl with window URL

    // Handle menu open and close
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <div className="social-share flex flex-col md:flex-row justify-around items-center relative">
            <button onClick={handleClick}>
                <Tooltip title={t("shareOn")} placement="top" arrow>
                    <span className="property-details-tool">
                        <Share />
                    </span>
                </Tooltip>
            </button>
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                PaperProps={{
                    style: {
                        backgroundColor: colors.grey[900],
                    },
                }}
            >
                <MenuItem onClick={handleClose}>
                    <Tooltip title={t("facebook")} placement={i18n.language === 'en' ? "left" : "right"} arrow>
                        <span>
                            <FacebookShareButton url={itemUrl} quote={title}>
                                <FacebookIcon size={25} round />
                            </FacebookShareButton>
                        </span>
                    </Tooltip>
                </MenuItem>
                <MenuItem onClick={handleClose}>
                    <Tooltip title={t("twitter")} placement={i18n.language === 'en' ? "left" : "right"} arrow>
                        <span>
                        <TwitterShareButton url={itemUrl} title={title}>
                            <TwitterIcon size={25} round />
                        </TwitterShareButton>
                        </span>
                    </Tooltip>
                </MenuItem>
                <MenuItem onClick={handleClose}>
                    <Tooltip title={t("linkedin")} placement={i18n.language === 'en' ? "left" : "right"} arrow>
                        <span>
                        <LinkedinShareButton url={itemUrl} title={title}>
                            <LinkedinIcon size={25} round />
                        </LinkedinShareButton>
                        </span>
                    </Tooltip>
                </MenuItem>
            </Menu>
        </div>
    );
};

export default SocialShare;