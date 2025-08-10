import React, { useContext } from "react";
import { Box } from "@mui/material";
import { Print } from "@mui/icons-material";
import { Tooltip } from '@mui/material'
import { CiHeart } from "react-icons/ci";
import { Context } from "../../../context/Context";
import SocialShare from "../social-share/SocialShare";
import { Link, NavLink } from "react-router-dom";
import { FaMagnifyingGlassLocation } from "react-icons/fa6";
import { BiSolidCommentEdit } from "react-icons/bi";
import { BiSolidCommentMinus } from "react-icons/bi";


const ItemDetailsTopCard = ({
    item,
    addItemToFavorites, 
    removeItemFromFavorites,
    userItemFavorites,
}) => {
    // Context for favorite and compare carts
    const {
        colors,
        showCommentInput,
        toggleCommentInput,
        t,
    } = useContext(Context);

    // Function to handle favorite button click
    const favoriteHandle = () => async () => {
                try {
                    if (userItemFavorites && userItemFavorites.some(fav => fav.id === item.id)) {
                    // Attempt to remove the item from favorites
                    await removeItemFromFavorites(item._id);
                    } else {
                    // Add item to favorites
                    await addItemToFavorites(item);
                    }
                } catch (error) {
                    // Handle any unexpected errors
                    console.error("Error handling favorite item:", error);
                    alert(t("error.failedToRemove")); // Show an error message
                }
        }
    
  return (
      <Box className="flex m-2">
        <style>
            {`
                .property-details-tool:hover {
                    background: ${colors.grey[500]};
                    color: ${colors.grey[900]};
                    transition-property: background-color, color;
                }
            `}
        </style>
            {
                item?.liveDemo 
                ? (
                    <Tooltip title={t("dashboard.location")} placement="top" arrow>
                                <button
                                    aria-label="location"
                                    className="property-details-tool">
                                    <NavLink
                                        to={item.liveDemo}
                                        underline="none"
                                        target="_blank"
                                        >
                                        <FaMagnifyingGlassLocation />
                                    </NavLink>
                                </button>
                    </Tooltip>
                )
                : null
            }
        <Tooltip title={t("homeContainer.favorite")} arrow placement="top">
            <button
                aria-label="Favorite"
                className="property-details-tool mx-1"
                style={{
                color: userItemFavorites && userItemFavorites.some(fav => fav.id === item.id) ? "red" : "",
                border: `1px solid ${colors.grey[500]}`,
                }}
                onClick={favoriteHandle}
            >
                <CiHeart />
            </button>
        </Tooltip>

        {/* Button to toggle the comment input visibility */}
        <button onClick={toggleCommentInput} className="property-details-tool">
            {showCommentInput ? 
            <Tooltip title={t("cancelComment")} placement="top" arrow>
                <span>
                    <BiSolidCommentMinus />
                </span>
            </Tooltip>
            : 
            <Tooltip title={t("addComment")} placement="top" arrow>
                <Link 
                    to="#comments"
                    onClick={e => {
                    e.preventDefault();
                    const el = document.getElementById('comments');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                >
                    <BiSolidCommentEdit />
                </Link>
            </Tooltip>
            }
        </button>
        <Tooltip title={t("shareOn")} arrow placement="top">
            <div className="property-details-tool mx-1">
                <SocialShare />
            </div>
        </Tooltip>
        <Tooltip title={t("print")} arrow placement="top">
            <button
                aria-label="print"
                className="property-details-tool"
                onClick={() => window.print()}
                >
                <Print />
            </button>
        </Tooltip>
      </Box>
  );
};

export default ItemDetailsTopCard;
