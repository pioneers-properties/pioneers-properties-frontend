import React, { useMemo } from "react";
import DropdownTabs from "../DropdownTabs/DropdownTabs";
import { ItemTabs } from "../DropdownTabs/ItemTabs";
import { MdKeyboardArrowDown } from "react-icons/md";
import { useTranslation } from "react-i18next";
import { Context } from "../../../context/Context";

const OptionFilter = ({
  itemOrderState,
  toggleOption,
  toggleOptionForAll,
  items = [], // Default to an empty array
  showMore,
  hideMore,
  open,
  rotate,
  optionTitle
}) => {
  const { itemOptionKeyMap } = React.useContext(Context);
  const { t } = useTranslation();

  // Memoize the propertyOptions array to avoid re-computing it on every render
  const propertyOptions = useMemo(() => {
    return items.reduce((acc, { propertyOption }) => {
      const translatedOption = itemOptionKeyMap[propertyOption] || propertyOption;
      if (!acc.some((cat) => cat.en === translatedOption)) {
        acc.push({
          en: translatedOption,
        });
      }
      return acc;
    }, []);
  }, [items, itemOptionKeyMap]);

  // Memoize the results array to avoid re-computing it on every render
  const results = useMemo(() => {
    return propertyOptions.map(({ en }) => {
      // Count items by propertyOption (using only the English propertyOption)
      const counter = items.filter((item) => itemOptionKeyMap[item.propertyOption] === en || item.propertyOption === en).length;

      // Determine if this is the active tab
      const isActive = itemOrderState === en;

      return (
        en && ( // Ensure the propertyOption name is not empty
          <ItemTabs
            key={en} // Use the English propertyOption as the key
            itemClass={isActive ? "dropdown-tabs dropdown-active-tabs" : "dropdown-tabs"}
            itemClick={() => {
              // Update the tab and pass the correct num value
              toggleOption(counter, en, items.filter((item) => itemOptionKeyMap[item.propertyOption] === en || item.propertyOption === en));
              hideMore(); // Call hideMore when this tab is clicked
            }}
            itemTitle={t(`itemOptions.${itemOptionKeyMap[en?.trim().toLowerCase()] || en?.trim().toLowerCase() || "unknown"}`)} // Use translation for item title
          />
        )
      );
    });
  }, [propertyOptions, items, itemOrderState, toggleOption, hideMore, itemOptionKeyMap, t]);

  return (
    <DropdownTabs
      orderState={itemOrderState}
      toggleTabForAll={toggleOptionForAll}
      showMore={showMore}
      hideMore={hideMore}
      open={open}
      items={items}
      results={results}
      content={
        <div className="flex flex-row justify-center items-center">
          <span>
              {optionTitle}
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

export default OptionFilter;
