import React, { useContext } from 'react'
import { Context } from '../../../context/Context';
import { ItemTabs } from '../DropdownTabs/ItemTabs';


const PropertyOptionFilter = () => {
    // App Context
    const { t, togglePropertyOption, optionState } = useContext(Context);
    // tabs Captions
    const tabsCaptions = [
        {
            id: "residential",
            label: t("itemOptions.residential"),
            tabState: "residential",
        },
        {
            id: "commercial",
            label: t("itemOptions.commercial"),
            tabState: "commercial",
        }
    ];
    
    
  return (
    <ul
        style={{
            margin: "auto",
            width: "60%",
        }}
        className="flex flex-row justify-around items-center"
    >
        {tabsCaptions.map((caption) => (
            <div
                key={caption.id}
                onClick={() => {
                    if (typeof togglePropertyOption === 'function') togglePropertyOption(caption.tabState);
                }}
                id={`tab-${caption.id}`}
                // className={optionState === caption.tabState ? "tabs active-tabs" : "tabs"}
                style={{
                    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
                }}
            >
                <ItemTabs
                    itemTitle={caption.label}
                    itemClass={optionState === caption.tabState ? "dropdown-tabs dropdown-active-tabs" : "dropdown-tabs"}
                />
            </div>
        ))}
    </ul>
  )
}

export default PropertyOptionFilter