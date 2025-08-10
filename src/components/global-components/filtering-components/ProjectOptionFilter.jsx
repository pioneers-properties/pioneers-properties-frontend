import React, { useMemo } from "react";
import DropdownTabs from "../DropdownTabs/DropdownTabs";
import { ItemTabs } from "../DropdownTabs/ItemTabs";
import { MdKeyboardArrowDown } from "react-icons/md";
import { useTranslation } from "react-i18next";
import { Context } from "../../../context/Context";



const ProjectOptionFilter = ({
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

  // Memoize the projectOptions array to avoid re-computing it on every render
  const projectOptions = useMemo(() => {
    return items.reduce((acc, { projectOption }) => {
      const translatedOption = itemOptionKeyMap[projectOption] || projectOption;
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
    return projectOptions.map(({ en }) => {
      // Count items by projectOption (using only the English projectOption)
      const counter = items.filter((item) => itemOptionKeyMap[item.projectOption] === en || item.projectOption === en).length;

      // Determine if this is the active tab
      const isActive = itemOrderState === en;

      return (
        en && ( // Ensure the projectOption name is not empty
          <ItemTabs
            key={en} // Use the English projectOption as the key
            itemClass={isActive ? "dropdown-tabs dropdown-active-tabs" : "dropdown-tabs"}
            itemClick={() => {
              // Update the tab and pass the correct num value
              toggleOption(counter, en, items.filter(item => 
                itemOptionKeyMap[item.projectOption] === en || item.projectOption === en
              ));
              hideMore(); // Call hideMore when this tab is clicked
            }}
            itemTitle={t(`itemOptions.${itemOptionKeyMap[en?.trim().toLowerCase()] || en?.trim().toLowerCase() || "unknown"}`)} // Use translation for project option title
          />
        )
      );
    });
  }, [projectOptions, items, itemOrderState, toggleOption, hideMore, itemOptionKeyMap, t]);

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

export default ProjectOptionFilter;
