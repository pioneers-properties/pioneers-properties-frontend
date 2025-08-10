// UnitsAccordion.jsx
import React, { useState, useContext } from "react";
import {
  Accordion,
  AccordionSummary,
  Typography,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { Context } from "../../../context/Context";
import { MdOutlineBed } from "react-icons/md";
import { FaShower } from "react-icons/fa";
import { IoCarSportOutline } from "react-icons/io5";
import { RiCustomSize } from "react-icons/ri";
import FloorPlanImageContent from "../floor-plan-image-content/FloorPlanImageContent";
import { Link } from "react-router-dom";
import "./UnitsAccordion.css";


export default function UnitsAccordion({ item }) {
  const [expanded, setExpanded] = useState("");
  const { t, user, isLTR } = useContext(Context);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  // Default contact info (fallback)
  const defaultPhone = "+971585520503";

  // Extract creator phone from item.user safely
  const creatorPhone = item?.user?.phone || "";
  const whatsappNumber =
    creatorPhone.replace(/[^0-9]/g, "") ||
    defaultPhone.replace(/[^0-9]/g, "");

  // Determine if logged-in user has privileged role
  const isPrivilegedUser =
    user &&
    ["superadmin", "admin", "author", "agent", "seller"].includes(user.role);

  // WhatsApp link: privileged users get creator's number, others get default
  const whatsappLink = isPrivilegedUser
    ? `https://wa.me/${whatsappNumber}`
    : `https://wa.me/${defaultPhone.replace(/[^0-9]/g, "")}`;

  return (
    <div className="w-full p-3">
      <h2>{t("dashboard.fromDeveloper")}</h2>

      {(item.units || []).map((unit, index) => {
        const panelId = `panel${index + 1}`;
        const isOpen = expanded === panelId;

        const { type, label, size, beds, baths, cars, floorPlanImage } = unit;

        return (
          <Box
            key={label || index}
            className="w-full pt-2 flex flex-row justify-around items-start"
          >
            <Accordion
              expanded={isOpen}
              onChange={handleChange(panelId)}
              className="bg-purple-50 rounded mb-4 floorPlanImageContainer"
              disableGutters
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon className="text-customColor" />}
                aria-controls={`${panelId}-content`}
                id={`${panelId}-header`}
                className="px-4 py-3 w-full"
              >
                <Box className="w-full flex flex-row justify-between items-center">
                  <Typography className="font-semibold text-customColor">
                    {label || type || `Unit ${index + 1}`}
                  </Typography>
                  <Box className="flex items-center gap-1 text-customColor text-sm select-none">
                    <RiCustomSize size={18} />
                    <span>{size || "N/A"}</span>
                  </Box>
                </Box>
              </AccordionSummary>

              <Box className="px-4 pb-4 flex flex-col justify-around items-center">
                <Box className="flex flex-row justify-around items-center w-full">
                  <Typography
                    variant="body2"
                    className="mb-1 flex items-center gap-1"
                  >
                    <MdOutlineBed size={18} />
                    {beds ?? "N/A"}
                  </Typography>
                  <Typography
                    variant="body2"
                    className="mb-1 flex items-center gap-1"
                  >
                    <FaShower size={16} />
                    {baths ?? "N/A"}
                  </Typography>
                  <Typography
                    variant="body2"
                    className="mb-1 flex items-center gap-1"
                  >
                    <IoCarSportOutline size={18} />
                    {cars ?? "N/A"}
                  </Typography>
                </Box>
                {floorPlanImage && floorPlanImage.filePath && (
                  <FloorPlanImageContent
                    label={label}
                    floorPlanImage={floorPlanImage}
                  />
                )}
              </Box>
            </Accordion>

            {/* WhatsApp Inquire Button */}
            <Box
              onClick={(e) => e.stopPropagation()}
              className="flex items-center ml-4"
            >
              <Link
                variant="outlined"
                color="primary"
                className={`flex flex-row justify-around items-center ${isLTR ? "ml-2" : ""} ${!isLTR ? "mr-2" : ""} btnY`}
                to={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("dashboard.inquire")}
                {<WhatsAppIcon />}
              </Link>
            </Box>
          </Box>
        );
      })}
    </div>
  );
}
