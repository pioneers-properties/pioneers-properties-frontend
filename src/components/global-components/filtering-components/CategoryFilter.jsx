import React, { useMemo } from "react";
import DropdownTabs from "../DropdownTabs/DropdownTabs";
import { ItemTabs } from "../DropdownTabs/ItemTabs";
import { MdKeyboardArrowDown } from "react-icons/md";
import { t } from "i18next";



const CategoryFilter = ({
  orderState,
  toggleTab,
  toggleTabForAll,
  items = [], // Default to an empty array
  showMore,
  hideMore,
  rotate,
  open,
}) => {
  // Memoize the categories array to avoid re-computing it on every render
  const categories = useMemo(() => {
    return items.reduce((acc, { category }) => {
      if (!acc.some((cat) => cat.en === category)) {
        acc.push({
          en: category,
        });
      }
      return acc;
    }, []);
  }, [items]);

  // Memoize the results array to avoid re-computing it on every render
  const results = useMemo(() => {
    return categories.map(({ en }) => {
      // Count items by category (using only the English category)
      const counter = items.filter((item) => item.category === en).length;

      // Determine if this is the active tab
      const isActive = orderState === en;

      return (
        en && ( // Ensure the category name is not empty
          <ItemTabs
            key={en} // Use the English category as the key
            itemClass={isActive ? "dropdown-tabs dropdown-active-tabs" : "dropdown-tabs"}
            itemClick={() => {
              // Update the tab and pass the correct num value
              toggleTab(counter, en, items.filter(item => 
                item.category === en
              ));
              hideMore(); // Call hideMore when this tab is clicked
            }}
            itemTitle={en} // Use the English category title directly
          />
        )
      );
    });
  }, [categories, items, orderState, toggleTab, hideMore]);

  return (
    <DropdownTabs
      orderState={orderState}
      toggleTabForAll={toggleTabForAll}
      showMore={showMore}
      hideMore={hideMore}
      open={open}
      items={items}
      results={results}
      content={
              <div className="flex flex-row justify-center items-center">
                <span
                  style={{
                    transform: rotate ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                >
                  <MdKeyboardArrowDown />
                </span>
                <span>
                    {t("selectCategory")}
                </span>
              </div>
            }
    />
  );
};

export default CategoryFilter;
