import React from "react";
import { Box, Modal, IconButton, Tooltip } from "@mui/material";
import { Context } from "../../../context/Context";
import { MdDeleteOutline } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import { IconComponent } from "../../global-components/header/IconComponent";

const modalStyle = {
  position: "absolute",
  top: "60px",
  right: "20px",
  minWidth: 320,
  borderRadius: 8,
  boxShadow: "0 2px 16px rgba(0,0,0,0.15)",
  padding: "16px",
  zIndex: 9999,
};

export const FavoritesCompareComponent = () => {
  const {
    t,
    openFav,
    setOpenFav,
    openCmp,
    setOpenCmp,
    colors,
    removePropertyFromFavorites,
    removeProjectFromFavorites,
    removePropertyFromCompares,
    removeProjectFromCompares,
    userPropertyFavorites,
    userProjectFavorites,
    userPropertyCompares,
    userProjectCompares,
    clearAllFavorites,
    clearAllCompares,
  } = React.useContext(Context);

  return (
    <Box className="fixed top-4 right-4 flex flex-col items-end z-50 space-y-2">
      {/* Favorites Modal */}
      <Modal open={openFav} onClose={() => setOpenFav(false)}>
        <Box style={{ backgroundColor: colors.grey[900] }} sx={modalStyle}>
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-customColor">{t("homeContainer.favorite")}</h3>
            <Tooltip title={t("close")} placement="bottom" arrow>
              <IconButton onClick={() => setOpenFav(false)} size="small">
                <IconComponent icon={<IoMdClose style={{ color: colors.grey[500] }} />} />
              </IconButton>
            </Tooltip>
          </div>
          {userPropertyFavorites.length === 0 && userProjectFavorites.length === 0 ? (
            <div className="text-gray-400 text-sm">{t("noFavoriteItems")}</div>
          ) : (
            <>
              <Box>
                {/* Property Favorites */}
                {userPropertyFavorites.length > 0 && (
                  <Box className={userProjectFavorites.length > 0 ? "border-b-2 border-b-customColor" : ""}>
                    <span>{t("homeContainer.propertyFavorite")}</span>
                    <ul className="space-y-2 mt-2">
                      {userPropertyFavorites.map((item) => (
                        <li key={item._id} className={`flex items-center gap-2 pb-2 ${userPropertyFavorites.length > 1 ? "border-b" : ""}`}>
                          <img src={item.image?.filePath || item.image || "https://i.ibb.co/4pDNDk1/avatar.png"} alt={item.name} className="h-10 w-14 rounded object-cover" />
                          <div className="flex-1">
                            <div className="font-semibold text-xs">{item.name}</div>
                            <div className="text-xs text-customColor">{item.price}</div>
                          </div>
                          <Tooltip title={t("homeContainer.removeFavorite")} placement="bottom" arrow>
                            <IconButton
                              size="small"
                              onClick={() => removePropertyFromFavorites(item._id)}
                              aria-label="Remove"
                            >
                              <IconComponent icon={<MdDeleteOutline style={{ color: colors.grey[500] }} />} />
                            </IconButton>
                          </Tooltip>
                        </li>
                      ))}
                    </ul>
                  </Box>
                )}
                {/* Project Favorites */}
                {userProjectFavorites.length > 0 && (
                  <Box className="my-2">
                    <span>{t("homeContainer.projectFavorite")}</span>
                    <ul className="space-y-2 mt-2">
                      {userProjectFavorites.map((item) => (
                        <li key={item._id} className={`flex items-center gap-2 pb-2 ${userProjectFavorites.length > 1 ? "border-b" : ""}`}>
                          <img src={item.image?.filePath || item.image || "https://i.ibb.co/4pDNDk1/avatar.png"} alt={item.name} className="h-10 w-14 rounded object-cover" />
                          <div className="flex-1">
                            <div className="font-semibold text-xs">{item.name}</div>
                            <div className="text-xs text-customColor">{item.price}</div>
                          </div>
                          <Tooltip title={t("homeContainer.removeFavorite")} placement="bottom" arrow>
                            <IconButton
                              size="small"
                              onClick={() => removeProjectFromFavorites(item._id)}
                              aria-label="Remove"
                            >
                              <IconComponent icon={<MdDeleteOutline style={{ color: colors.grey[500] }} />} />
                            </IconButton>
                          </Tooltip>
                        </li>
                      ))}
                    </ul>
                  </Box>
                )}
              </Box>
              {/* Clear All Favorites Button */}
              <button 
                onClick={clearAllFavorites} 
                className="mt-4"
              >
                {t("homeContainer.clearAllFavorites")}
              </button>
            </>
          )}
        </Box>
      </Modal>

      {/* Compare Modal */}
      <Modal open={openCmp} onClose={() => setOpenCmp(false)}>
        <Box sx={modalStyle} style={{ backgroundColor: colors.grey[900] }}>
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-customColor">{t("homeContainer.compare")}</h3>
            <Tooltip title={t("close")} placement="bottom" arrow>
              <IconButton onClick={() => setOpenCmp(false)} size="small">
                <IconComponent icon={<IoMdClose style={{ color: colors.grey[500] }} />} />
              </IconButton>
            </Tooltip>
          </div>
          {userPropertyCompares.length === 0 && userProjectCompares.length === 0 ? (
            <div className="text-gray-400 text-sm">{t("noComparison")}</div>
          ) : (
            <>
              <Box>
                {/* Property Compares */}
                {userPropertyCompares.length > 0 && (
                  <Box className={userProjectCompares.length > 0 ? "border-b-2 border-b-customColor" : ""}>
                    <span>{t("homeContainer.propertyCompare")}</span>
                    <ul className="space-y-2 mt-2">
                      {userPropertyCompares.map((item) => (
                        <li key={item._id} className={`flex items-center gap-2 pb-2 ${userPropertyCompares.length > 1 ? "border-b" : ""}`}>
                          <img src={item.image?.filePath || item.image || "https://i.ibb.co/4pDNDk1/avatar.png"} alt={item.name} className="h-10 w-14 rounded object-cover" />
                          <div className="flex-1">
                            <div className="font-semibold text-xs">{item.name}</div>
                            <div className="text-xs text-customColor">{item.price}</div>
                          </div>
                          <Tooltip title={t("homeContainer.removeCompare")} placement="bottom" arrow>
                            <IconButton
                              size="small"
                              onClick={() => removePropertyFromCompares(item._id)}
                              aria-label="Remove"
                            >
                              <IconComponent icon={<MdDeleteOutline style={{ color: colors.grey[500] }} />} />
                            </IconButton>
                          </Tooltip>
                        </li>
                      ))}
                    </ul>
                  </Box>
                )}
                {/* Project Compares */}
                {userProjectCompares.length > 0 && (
                  <Box className="my-2">
                    <span>{t("homeContainer.projectCompare")}</span>
                    <ul className="space-y-2 mt-2">
                      {userProjectCompares.map((item) => (
                        <li key={item._id} className={`flex items-center gap-2 pb-2 ${userProjectCompares.length > 1 ? "border-b" : ""}`}>
                          <img src={item.image?.filePath || item.image || "https://i.ibb.co/4pDNDk1/avatar.png"} alt={item.name} className="h-10 w-14 rounded object-cover" />
                          <div className="flex-1">
                            <div className="font-semibold text-xs">{item.name}</div>
                            <div className="text-xs text-customColor">{item.price}</div>
                          </div>
                          <Tooltip title={t("homeContainer.removeCompare")} placement="bottom" arrow>
                            <IconButton
                              size="small"
                              onClick={() => removeProjectFromCompares(item._id)}
                              aria-label="Remove"
                            >
                              <IconComponent icon={<MdDeleteOutline style={{ color: colors.grey[500] }} />} />
                            </IconButton>
                          </Tooltip>
                        </li>
                      ))}
                    </ul>
                  </Box>
                )}
              </Box>
              {/* Clear All Compares Button */}
              <button 
                onClick={clearAllCompares} 
                className="mt-4"
              >
                {t("homeContainer.clearAllCompares")}
              </button>
              </>
          )}
        </Box>
      </Modal>
    </Box>
  );
};
