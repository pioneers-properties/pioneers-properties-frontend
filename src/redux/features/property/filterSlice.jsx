import { createSlice } from "@reduxjs/toolkit";

// ✅ The definitive, robust parser to handle all price formats.
const priceParser = (value) => {
    if (value == null) return 0;
    if (typeof value === 'number') return value;

    let numericValue = String(value).toLowerCase().trim();
    if (!numericValue) return 0;

    numericValue = numericValue.replace(',', '.');

    let multiplier = 1;
    if (numericValue.endsWith('m')) {
        multiplier = 1000000;
        numericValue = numericValue.slice(0, -1);
    } else if (numericValue.endsWith('k')) {
        multiplier = 1000;
        numericValue = numericValue.slice(0, -1);
    }

    numericValue = numericValue.replace(/[^0-9.]/g, '');
    const parsed = parseFloat(numericValue);
    return isNaN(parsed) ? 0 : parsed * multiplier;
};

const initialState = {
  filteredProperties: null, // 👈 Start as null
};

const filterSlice = createSlice({
  name: "filterReducerProperty",
  initialState,
  reducers: {
    FILTER_PROPERTIES(state, action) {
      const { properties, search, filters } = action.payload;

      // Check if there's any actual filter applied
      const noFiltersApplied = !search &&
        (!filters || Object.values(filters).every(val => {
          if (Array.isArray(val)) return val.length === 0;
          return val === "" || val === false || val == null;
        }));

      if (noFiltersApplied) {
        state.filteredProperties = properties; // Set to full list of properties
        return;
      }

      let tempProperties = [...properties];

      if (search) {
        const lowercasedSearch = search.toLowerCase();
        tempProperties = tempProperties.filter(p =>
          Object.values(p).some(val =>
            String(val).toLowerCase().includes(lowercasedSearch)
          )
        );
      }

      if (filters) {
        const isFilterValid = (value) => value != null && value !== '';

        tempProperties = tempProperties.filter(property => {
          const propertyPrice = priceParser(property.price);

          if (isFilterValid(filters.minPrice) && propertyPrice < Number(filters.minPrice)) return false;
          if (isFilterValid(filters.maxPrice) && propertyPrice > Number(filters.maxPrice)) return false;
          if (isFilterValid(filters.minBeds) && Number(property.beds) < Number(filters.minBeds)) return false;
          if (isFilterValid(filters.minBaths) && Number(property.baths) < Number(filters.minBaths)) return false;
          if (isFilterValid(filters.minSize) && Number(property.size) < Number(filters.minSize)) return false;
          if (isFilterValid(filters.maxSize) && Number(property.size) > Number(filters.maxSize)) return false;
          if (filters.isFeatured && !property.isFeatured) return false;
          if (filters.isOffPlan && !property.isOffPlan) return false;
          if (filters.hasShow && !property.hasShow) return false;

          if (Array.isArray(filters.features) && filters.features.length > 0) {
            if (!Array.isArray(property.features) || !filters.features.every(f => property.features.includes(f))) {
              return false;
            }
          }

          return true;
        });

        if (filters.sort) {
          tempProperties.sort((a, b) => {
            const priceA = priceParser(a.price);
            const priceB = priceParser(b.price);

            switch (filters.sort) {
              case 'price-asc': return priceA - priceB;
              case 'price-desc': return priceB - priceA;
              case 'beds-asc': return a.beds - b.beds;
              case 'beds-desc': return b.beds - a.beds;
              default: return 0;
            }
          });
        }
      }

      state.filteredProperties = tempProperties;
    },
  },
});

export const { FILTER_PROPERTIES } = filterSlice.actions;
export const selectFilteredProperties = (state) => state.filterReducerProperty.filteredProperties;
export default filterSlice.reducer;
