import { createSlice } from "@reduxjs/toolkit";

// ✅ Shared parser
const priceParser = (value) => {
  if (value == null) return 0;
  if (typeof value === "number") return value;

  let numericValue = String(value).toLowerCase().trim();
  if (!numericValue) return 0;

  numericValue = numericValue.replace(",", ".");

  let multiplier = 1;
  if (numericValue.endsWith("m")) {
    multiplier = 1000000;
    numericValue = numericValue.slice(0, -1);
  } else if (numericValue.endsWith("k")) {
    multiplier = 1000;
    numericValue = numericValue.slice(0, -1);
  }

  numericValue = numericValue.replace(/[^0-9.]/g, "");
  const parsed = parseFloat(numericValue);
  return isNaN(parsed) ? 0 : parsed * multiplier;
};

const initialState = {
  filteredProjects: null,
};

const isEmptyFilters = (filters) => {
  if (!filters) return true;

  return Object.entries(filters).every(([key, value]) => {
    if (Array.isArray(value)) return value.length === 0;
    return value === null || value === "" || value === false;
  });
};

const filterSlice = createSlice({
  name: "filterReducerProject",
  initialState,
  reducers: {
    FILTER_PROJECTS(state, action) {
      const { projects, search, filters } = action.payload;

      const hasSearch = !!search?.trim();
      const hasFilters = filters && !isEmptyFilters(filters);

      // ✅ If no search and filters: return null
      if (!hasSearch && !hasFilters) {
        state.filteredProjects = projects;
        return;
      }

      let tempProjects = [...projects];

      // ✅ Search
      if (hasSearch) {
        const lowercasedSearch = search.toLowerCase();
        tempProjects = tempProjects.filter((p) =>
          Object.values(p).some((val) =>
            String(val).toLowerCase().includes(lowercasedSearch)
          )
        );
      }

      // ✅ Filtering logic
      if (hasFilters) {
        const isFilterValid = (value) =>
          value !== null && value !== "" && value !== undefined;

        tempProjects = tempProjects.filter((project) => {
          const projectPrice = priceParser(project.price);

          if (
            isFilterValid(filters.minPrice) &&
            projectPrice < Number(filters.minPrice)
          )
            return false;
          if (
            isFilterValid(filters.maxPrice) &&
            projectPrice > Number(filters.maxPrice)
          )
            return false;
          if (
            isFilterValid(filters.minBeds) &&
            Number(project.beds) < Number(filters.minBeds)
          )
            return false;
          if (
            isFilterValid(filters.minBaths) &&
            Number(project.baths) < Number(filters.minBaths)
          )
            return false;
          if (
            isFilterValid(filters.minSize) &&
            Number(project.size) < Number(filters.minSize)
          )
            return false;
          if (
            isFilterValid(filters.maxSize) &&
            Number(project.size) > Number(filters.maxSize)
          )
            return false;
          if (filters.isFeatured && !project.isFeatured) return false;
          if (filters.isOffPlan && !project.isOffPlan) return false;
          if (filters.hasShow && !project.hasShow) return false;

          if (
            Array.isArray(filters.features) &&
            filters.features.length > 0
          ) {
            if (
              !Array.isArray(project.features) ||
              !filters.features.every((f) =>
                project.features.includes(f)
              )
            ) {
              return false;
            }
          }

          return true;
        });
      }

      // ✅ Sorting
      if (filters && filters.sort) {
        tempProjects.sort((a, b) => {
          const priceA = priceParser(a.price);
          const priceB = priceParser(b.price);

          switch (filters.sort) {
            case "price-asc":
              return priceA - priceB;
            case "price-desc":
              return priceB - priceA;
            case "beds-asc":
              return a.beds - b.beds;
            case "beds-desc":
              return b.beds - a.beds;
            default:
              return 0;
          }
        });
      }

      state.filteredProjects = tempProjects;
    },
  },
});

export const { FILTER_PROJECTS } = filterSlice.actions;
export const selectFilteredProjects = (state) =>
  state.filterReducerProject.filteredProjects;
export default filterSlice.reducer;
