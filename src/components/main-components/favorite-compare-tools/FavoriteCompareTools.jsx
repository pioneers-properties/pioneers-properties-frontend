import React from 'react'
import { Tooltip } from '@mui/material'
import { CiHeart, CiCirclePlus, CiCircleMinus } from "react-icons/ci";

const FavoriteCompareTools = ({
    addItemToFavorites,
    addItemToCompare,
    removeItemFromFavorites,
    removeItemFromCompares,
    userItemCompares,
    userItemFavorites,
    item,
    t
}) => {

  // Always use id or _id for matching
  const itemId = item.id || item._id;
  const isFavorite = userItemFavorites && userItemFavorites.some(fav => (fav.id || fav._id) === itemId);
  const isCompared = userItemCompares && userItemCompares.some(item => (item.id || item._id) === itemId);

  return (
    <>
      <Tooltip title={t("homeContainer.favorite")} arrow placement="top">
        <button
          aria-label="Favorite"
          className="favorite"
          style={{
            color: isFavorite ? "red" : "white"
          }}
          onClick={() =>
            isFavorite ? removeItemFromFavorites(itemId) : addItemToFavorites(item)
          }
        >
          <CiHeart />
        </button>
      </Tooltip>
      <Tooltip title={t("homeContainer.addToCompare")} arrow placement="top">
        <button
          aria-label="Compare"
          className="item-tool compare"
        >
          {isCompared ? (
            <span onClick={() => removeItemFromCompares(itemId)}>
              <CiCircleMinus />
            </span>
          ) : (
            <span onClick={() => addItemToCompare(item)}>
              <CiCirclePlus />
            </span>
          )}
        </button>
      </Tooltip>
    </>
  )
}

export default FavoriteCompareTools