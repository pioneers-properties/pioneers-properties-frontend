import React from "react";
import ListingRestFilter from "../listing-rest-filter/ListingRestFilter"


// CHANGED: The component now receives onApplyFilters instead of 'items'
const ListingFilter = ({ 
    SearchChange,
    search,
    searchCloseHandle,
    openItemsSearch,
    handleApplyFilters, 
    setShowFilter,
    itemOrderState,
    toggleTab,
    open,
    showMore,
    hideMore,
    items,
    rotate,
    toggleOption,
    optionOrderState,
    toggleOptionForAll,
    toggleTabForAll,
    optionOpen,
    showOptionMore,
    hideOptionMore,
    optionRotate,
    toggleStatus,
    statusOrderState,
    toggleStatusForAll,
    statusOpen,
    showStatusMore,
    hideStatusMore,
    statusRotate,
    typeTitle,
    optionTitle,
    statusTitle,
    optionContent
}) => {

    return (
        <ListingRestFilter
            toggleTab={toggleTab}
            toggleTabForAll={toggleTabForAll}
            toggleOption={toggleOption}
            toggleOptionForAll={toggleOptionForAll}
            toggleStatus={toggleStatus}
            toggleStatusForAll={toggleStatusForAll}
            showStatusMore={showStatusMore}
            hideStatusMore={hideStatusMore}
            open={open}
            rotate={rotate}
            optionRotate={optionRotate}
            optionOpen={optionOpen}
            showMore={showMore}
            hideMore={hideMore}
            showOptionMore={showOptionMore}
            hideOptionMore={hideOptionMore}
            items={items}
            SearchChange={SearchChange}
            search={search}
            searchCloseHandle={searchCloseHandle}
            openItemsSearch={openItemsSearch}
            itemOrderState={itemOrderState}
            statusOrderState={statusOrderState}
            optionOrderState={optionOrderState}
            statusOpen={statusOpen}
            statusRotate={statusRotate}
            onApplyFilters={handleApplyFilters}
            setShowFilter={setShowFilter}
            typeTitle={typeTitle}
            optionTitle={optionTitle}
            statusTitle={statusTitle}
            optionContent={optionContent}
    />
    );
};

export default ListingFilter;