import React, { useContext } from 'react';
import CategoryFilter from './filtering-components/CategoryFilter';
import { Context } from '../../context/Context';
import { FiSearch } from "react-icons/fi";


const ItemsFilter = ({
    orderState,
    toggleTab,
    toggleTabForAll,
    open,
    rotate, 
    setRotate,
    showMore,
    hideMore,
    items,
    SearchChange,
    search,
    searchItems,
    placeholderItem
}) => {
  const { t, isLTR, colors } = useContext(Context);
  return (
    <div 
      className="items-filter p-2 flex flex-row items-center w-full"
      style={{ direction: !isLTR ? 'ltr' : 'rtl' }}
      >
        <CategoryFilter
          toggleTabForAll={toggleTabForAll}
          orderState={orderState} 
          toggleTab={toggleTab} 
          open={open}
          showMore={showMore}
          hideMore={hideMore}
          rotate={rotate}
          setRotate={setRotate}
          items={items}
        />
        <div className="search-section-container flex flex-row justify-between items-center">
        <form
          className="flex flex-row justify-between items-center w-full"
          onSubmit={e => e.preventDefault()}
          role="search"
          style={{ direction: !isLTR ? 'ltr' : 'rtl' }}
        >
          <input
            id={searchItems}
            type="text"
            value={search}
            onChange={SearchChange}
            placeholder={t(placeholderItem)}
            className={`flex-1 border ${!isLTR ? 'rounded-l ml-1' : 'rounded-r mr-1'} px-2 py-2 focus:outline-none focus:ring-2 focus:ring-primary`}
            aria-label="Search items"
            style={{ 
                backgroundColor: colors.grey[900],
                color: colors.grey[500],
                direction: isLTR ? 'ltr' : 'rtl',
            }}
          />
          <span className={`item-search-button px-3 py-2 ${!isLTR ? 'rounded-r mr-1' : 'rounded-l'}`}><FiSearch fontSize="22" /> </span>
        </form>
        </div>
    </div>
  );
}

export default ItemsFilter;