import { Box } from "@mui/material";
import React, { useContext, useEffect, useState, useRef } from "react";
import { Context } from "../../../context/Context";

const ItemDetailsLinks = ({ colors, item, similarItems, relatedItems }) => {
  const [show, setShow] = useState(true);
  const [activeSection, setActiveSection] = useState("");
  const lastScrollY = useRef(window.scrollY);
  const { t } = useContext(Context);

  const navSections = [
    item?.area ? { id: "address", label: t("itemDetails.address") } : null,
    item?.description ? { id: "description", label: t("itemDetails.description") } : null,
    item?.paymentPlan ? { id: "paymentPlan", label: t("dashboard.paymentPlan") } : null,
    item?.video || item?.videoUrl ? { id: "video", label: t("itemDetails.itemVideo") } : null,
    item?.keyFeatures ? { id: "keyFeatures", label: t("dashboard.keyFeatures") } : null,
    item?.locationFeatures ? { id: "location-features", label: t("dashboard.locationFeatures") } : null,
    item?.features?.length > 0 ? { id: "features", label: t("dashboard.features") } : null,
    item?.units ? { id: "units", label: t("dashboard.units") } : null,
    relatedItems?.length > 0 ? { id: "similarItems", label: t(`${similarItems}`) } : null,
  ].filter(Boolean); // Filter out null values

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const nearBottom = window.innerHeight + currentScroll >= document.body.offsetHeight - 4000;

      setShow(nearBottom && currentScroll > lastScrollY.current);

      lastScrollY.current = currentScroll;

      // Update active section based on scroll position
      navSections.forEach((section) => {
        const element = document.getElementById(section.id);
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          if (top <= window.innerHeight / 2 && bottom >= window.innerHeight / 2) {
            setActiveSection(section.id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navSections]);

  const handleNavigationClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  return (
    <Box
      className={`property-details-links fixed left-0 w-full my-4 transition-all duration-300 z-30 ${
        show ? "block" : "hidden"
      }`}
      sx={{
        backgroundColor: colors.grey[900],
        height: "50px",
        border: "1px solid var(--color-primary-variant)",
      }}
    >
      <ul className="property-navigation overflow-y-hidden flex flex-row items-center justify-around list-none p-0 m-0 h-full">
        {navSections.map((section) => (
          <li
            className={`property-navigation-item h-full flex items-center justify-center w-full ${
              activeSection === section.id ? "details-links-active" : ""
            }`}
            style={{
              borderLeft: "1px solid var(--color-primary)"
            }}
            key={section.id}
            onClick={() => handleNavigationClick(section.id)}
          >
            <a className="target transition" href={`#${section.id}`}>
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </Box>
  );
};

export default ItemDetailsLinks;
