import React, { useMemo } from "react";
import DropdownTabs from "../DropdownTabs/DropdownTabs";
import { ItemTabs } from "../DropdownTabs/ItemTabs";
import { MdKeyboardArrowDown } from "react-icons/md";
import { Context } from "../../../context/Context";
import { useTranslation } from "react-i18next";

const StatusFilter = ({
  itemOrderState,
  toggleStatus,
  toggleStatusForAll,
  items = [], // Default to an empty array
  showMore,
  hideMore,
  open,
  rotate,
  statusTitle
}) => {
  const { statusKeyMap } = React.useContext(Context);
  const { t } = useTranslation();

  // Memoize the statuss array to avoid re-computing it on every render
  const statuss = useMemo(() => {
    return items.reduce((acc, { status }) => {
      const translatedStatus = statusKeyMap[status] || status;
      if (!acc.some((cat) => cat.en === translatedStatus)) {
        acc.push({
          en: translatedStatus,
        });
      }
      return acc;
    }, []);
  }, [items, statusKeyMap]);

  // Memoize the results array to avoid re-computing it on every render
  const results = useMemo(() => {
    return statuss.map(({ en }) => {
      const counter = items.filter((item) => statusKeyMap[item.status] === en || item.status === en).length;
      const isActive = itemOrderState === en;

      return (
        en && (
          <ItemTabs
            key={en}
            itemClass={isActive ? "dropdown-tabs dropdown-active-tabs" : "dropdown-tabs"}
            itemClick={() => {
              toggleStatus(counter, en, items.filter((item) => statusKeyMap[item.status] === en || item.status === en));
              hideMore();
            }}
            itemTitle={t(`statusTypes.${statusKeyMap[en?.trim().toLowerCase()] || en?.trim().toLowerCase() || "unknown"}`)}
          />
        )
      );
    });
  }, [statuss, items, itemOrderState, toggleStatus, hideMore, statusKeyMap, t]);

  return (
    <DropdownTabs
      orderState={itemOrderState}
      toggleTabForAll={toggleStatusForAll}
      showMore={showMore}
      hideMore={hideMore}
      open={open}
      items={items}
      results={results}
      content={
        <div className="flex flex-row justify-center items-center">
          <span>
              {statusTitle}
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

export default StatusFilter;
