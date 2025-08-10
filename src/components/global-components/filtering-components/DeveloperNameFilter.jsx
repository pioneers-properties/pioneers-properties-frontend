import React, { useMemo } from "react";
import DropdownTabs from "../DropdownTabs/DropdownTabs";
import { ItemTabs } from "../DropdownTabs/ItemTabs";
import { MdKeyboardArrowDown } from "react-icons/md";



const DeveloperNameFilter = ({
  developerOrderState,
  toggleDeveloperOption,
  toggleDeveloperForAll,
  items = [], // Default to an empty array
  showMore,
  hideMore,
  open,
  rotate,
  optionTitle
}) => {

  // Memoize the developerNames array to avoid re-computing it on every render
  const developerNames = useMemo(() => {
    return items.reduce((acc, { developerName }) => {
      if (!acc.some((cat) => cat.en === developerName)) {
        acc.push({
          en: developerName,
        });
      }
      return acc;
    }, []);
  }, [items]);

  // Memoize the results array to avoid re-computing it on every render
  const results = useMemo(() => {
    return developerNames.map(({ en }) => {
      // Count items by developerName (using only the English developerName)
      const counter = items.filter((item) => item.developerName === en).length;

      // Determine if this is the active tab
      const isActive = developerOrderState === en;

      return (
        en && ( // Ensure the developerName name is not empty
          <ItemTabs
            key={en} // Use the English developerName as the key
            itemClass={isActive ? "dropdown-tabs dropdown-active-tabs" : "dropdown-tabs"}
            itemClick={() => {
              // Update the tab and pass the correct num value
              toggleDeveloperOption(counter, en, items.filter(item => 
                item.developerName === en
              ));
              hideMore(); // Call hideMore when this tab is clicked
            }}
            itemTitle={en} // Use the English developerName title directly
          />
        )
      );
    });
  }, [developerNames, items, developerOrderState, toggleDeveloperOption, hideMore]);

  return (
    <DropdownTabs
      orderState={developerOrderState}
      toggleTabForAll={toggleDeveloperForAll}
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

export default DeveloperNameFilter;
