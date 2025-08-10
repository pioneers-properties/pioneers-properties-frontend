import React, { useContext, useMemo } from "react";
import DropdownTabs from "../DropdownTabs/DropdownTabs";
import { ItemTabs } from "../DropdownTabs/ItemTabs";
import { MdKeyboardArrowDown } from "react-icons/md";
import { Context } from "../../../context/Context";
import { useTranslation } from "react-i18next";

const ItemTypeFilter = ({
  itemOrderState,
  toggleTab,
  toggleTabForAll,
  items = [], // Default to an empty array
  showMore,
  hideMore,
  open,
  rotate,
  typeTitle,
}) => {
  const { propertyTypeKeyMap, projectTypeKeyMap } = useContext(Context);
  const { t } = useTranslation();

  // Memoize the itemTypes array to avoid re-computing it on every render
  const itemTypes = useMemo(() => {
    return items.reduce((acc, { itemType }) => {
      const translatedType = propertyTypeKeyMap?.[itemType] || projectTypeKeyMap?.[itemType] || itemType;
      if (!acc.some((cat) => cat.en === translatedType)) {
        acc.push({
          en: translatedType,
        });
      }
      return acc;
    }, []);
  }, [items, propertyTypeKeyMap, projectTypeKeyMap]);

  // Memoize the results array to avoid re-computing it on every render
  const results = useMemo(() => {
    return itemTypes.map(({ en }) => {
      // Count items by itemType (using only the English itemType)
      const counter = items.filter(
        (item) => propertyTypeKeyMap?.[item.itemType] === en || projectTypeKeyMap?.[item.itemType] === en || item.itemType === en
      ).length;

      // Determine if this is the active tab
      const isActive = itemOrderState === en;

      return (
        en && ( // Ensure the itemType name is not empty
          <ItemTabs
            key={en} // Use the English itemType as the key
            itemClass={isActive ? "dropdown-tabs dropdown-active-tabs" : "dropdown-tabs"}
            itemClick={() => {
              // Update the tab and pass the correct num value
              toggleTab(counter, en, items.filter(
                (item) => propertyTypeKeyMap?.[item.itemType] === en || projectTypeKeyMap?.[item.itemType] === en || item.itemType === en
              ));
              hideMore(); // Call hideMore when this tab is clicked
            }}
            itemTitle={t(`${propertyTypeKeyMap?.[en?.trim().toLowerCase()] ? 'propertyTypes' : 'projectTypes'}.${propertyTypeKeyMap?.[en?.trim().toLowerCase()] || projectTypeKeyMap?.[en?.trim().toLowerCase()] || en?.trim().toLowerCase() || "unknown"}`)} // Translate item type title
          />
        )
      );
    });
  }, [itemTypes, items, itemOrderState, toggleTab, hideMore, propertyTypeKeyMap, projectTypeKeyMap, t]);

  return (
    <DropdownTabs
      orderState={itemOrderState}
      toggleTabForAll={toggleTabForAll}
      showMore={showMore}
      hideMore={hideMore}
      open={open}
      items={items}
      results={results}
      content={
        <div className="flex flex-row justify-center items-center">
          <span>
              {typeTitle}
          </span>
          <span
            style={{
              transform: rotate ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
            <MdKeyboardArrowDown />
          </span>
        </div>
      }
    />
  );
};

export default ItemTypeFilter;
