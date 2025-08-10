import React, { useMemo } from "react";
import SearchComponent from "./SearchComponent";
import { useTranslation } from "react-i18next";

const SearchContent = ({
  searchVal,
  searchOpen,
  setSearchVal,
  openHeaderSearch,
  setOpenHeaderSearch,
  closeSearch,
}) => {
  const items = [
    {
      id: 1,
      name: "my services",
      name_ar: "خدماتي",
      itemFiltered: "/services",
    },
    {
      id: 2,
      name: "my blogs",
      name_ar: "مدوناتي",
      itemFiltered: "/blogs",
    },
    {
      id: 3,
      name: "my previous works",
      name_ar: "اعمالي السابقة",
      itemFiltered: "/portfolios",
    },
    {
      id: 4,
      name: "Software Engineering",
      name_ar: "هندسة برمجيات",
      itemFiltered: "/services#SoftwareEngineering",
    },
    {
      id: 5,
      name: "SEO optimization",
      name_ar: "تحسين مبادئ السيو",
      itemFiltered: "/services#SEOoptimization",
    },
    {
      id: 6,
      name: "products Photography",
      name_ar: "التصوير الفوتوعرافى للمنتجات",
      itemFiltered: "/services#productsPhotography",
    },
    {
      id: 7,
      name: "graphic Designing",
      name_ar: "تصميم الجرافيك",
      itemFiltered: "/services#graphicDesigning",
    },
    {
      id: 8,
      name: "content Creating",
      name_ar: "صناعة المحتوى",
      itemFiltered: "/services#contentCreating",
    },
    {
      id: 9,
      name: "sponsored Ads",
      name_ar: "الاعلانات الممولة",
      itemFiltered: "/services#SponsoredAds",
    },
  ];

  // Translation
  const { i18n } = useTranslation();

  // Memoize the searchItems array to avoid recalculating it on every render
  const searchItems = useMemo(() => {
    return items.map((item) => {
      if (i18n.language === "ar") {
        return {
          id: item.id,
          name: item.name_ar,
          itemFiltered: item.itemFiltered,
        };
      }
      return item;
    });
  }, [i18n.language]);

  return (
    <SearchComponent
      searchOpen={searchOpen}
      searchVal={searchVal}
      setSearchVal={setSearchVal}
      searchItems={searchItems}
      openHeaderSearch={openHeaderSearch}
      setOpenHeaderSearch={setOpenHeaderSearch}
      closeSearch={closeSearch}
    />
  );
};

export default SearchContent;