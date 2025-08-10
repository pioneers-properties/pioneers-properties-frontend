import React, { createContext, useState, useLayoutEffect, useEffect, useCallback, useMemo } from 'react';
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import {
  selectUser,
  logout, 
  RESET,
} from "../redux/features/auth/authSlice";
import {useTheme} from '@mui/material';
import { tokens } from "../theme";
import { getBlogs } from "../redux/features/blog/blogSlice";
import { 
  addToCompare, 
  addToFavorite, 
  removeFromFavorite,
  removeFromCompare, 
  getProperties,
  selectUserFavorites, 
  selectUserCompares,
  RESET_USER_LISTS,
  getUserFavorites,
  getUserCompares,
  clearPropertyFavorites,
  clearPropertyCompares,
  rateProperty
 } from "../redux/features/property/propertySlice";
import { 
  getProjects,
  addProjectToFavorite,
  addProjectToCompare,
  removeProjectFromFavorite,
  removeProjectFromCompare,
  selectUserProjectFavorites,
  selectUserProjectCompares,
  getUserProjectFavorites,
  getUserProjectCompares,
  clearProjectFavorites,
  clearProjectCompares,
  rateProject
 } from '../redux/features/project/projectSlice';
import { useNavigate } from 'react-router-dom';
import { getVideos } from "../redux/features/video/videoSlice";
import { getItems } from '../data/global/mainItems';
import { getDevelopers } from '../redux/features/developer/developerSlice';
// import io from 'socket.io-client';
// import { BACKEND_URL } from "../redux/helper.js";



// Create a context
export const Context = createContext();

// ThemeProvider component to manage the theme state
export const ContextProvider = ({ children }) => {
  // user Select
  const user = useSelector(selectUser);

  const Navigate = useNavigate();
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Translation
  const { i18n, t } = useTranslation();
  // Get the current language from i18n for the useEffect dependency
  const currentLanguage = i18n.language;
  // Determine the position based on the current language
  const isLTR = i18n.language === 'en' || i18n.language === 'de' || i18n.language === 'zh' || i18n.language === 'fr';
  // Initial State
  const initialState = {
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    bio: user?.bio || "",
    photo: user?.photo || "",
    role: user?.role || "",
    isVerified: user?.isVerified || false,
  };

  // Language State
    const [language, setLanguage] = useState('en')

  // Role Key Mapping
  const roleKeyMap = {
    // English to key
    "superadmin": "superAdmin",
    "admin": "admin",
    "author": "author",
    "subscriber": "subscriber",
    "suspended": "suspended",
    "agent": "agent",
    "seller": "seller",
    "buyer": "buyer",
    "unknownRole": "unknownRole",

    // Arabic to key
    "المشرف العام": "superAdmin", // superadmin
    "المسؤل": "admin", // admin
    "المؤلف": "author", // author
    "المشترك": "subscriber", // subscriber
    "الموقوف": "suspended", // suspended
    "الوكيل": "agent", // agent
    "البائع": "seller", // seller
    "المشتري": "buyer", // buyer
    "غير معروف": "unknownRole", // unknown role

    // French to key
    "super administrateur": "superAdmin", // superadmin
    "administrateur": "admin", // admin
    "auteur": "author", // author
    "abonné": "subscriber", // subscriber
    "suspendu": "suspended", // suspended
    "vendeur": "seller", // seller
    "acheteur": "buyer", // buyer
    "rôle inconnu": "unknownRole", // unknown role

    // German to key
    "superadministrator": "superAdmin", // superadmin
    "administrator": "admin", // admin
    "autor": "author", // author
    "abonnent": "subscriber", // subscriber
    "suspendiert": "suspended", // suspended
    "verkäufer": "seller", // seller
    "käufer": "buyer", // buyer
    "unbekannte rolle": "unknownRole", // unknown role

    // Chinese to key
    "超级管理员": "superAdmin", // superadmin
    "管理员": "admin", // admin
    "作者": "author", // author
    "订阅者": "subscriber", // subscriber
    "暂停": "suspended", // suspended
    "代理": "agent", // agent
    "卖家": "seller", // seller
    "买家": "buyer", // buyer
    "未知角色": "unknownRole", // unknown role
  };


  // Property Option Key Mapping
  const propertyOptionKeyMap = {
    // English to key
    "residential": "residential",
    "commercial": "commercial",
    // Arabic to key
    "سكني": "residential",
    "تجاري": "commercial",
  };

  // Floor Plan Type Key Mapping
  const floorPlanTypeKeyMap = {
    // English
    "studio": "studio",
    "1br": "1br",
    "2br": "2br",
    "3br": "3br",
    "4br": "4br",
    "5br": "5br",
    "6br": "6br",
    "duplex": "duplex",
    "triplex": "triplex",
    "penthouse": "penthouse",
    "townhouse": "townhouse",
    "villa": "villa",
    "twinVilla": "twinVilla",
    "semiDetachedVilla": "semiDetachedVilla",
    "fullBuilding": "fullBuilding",
    "podium": "podium",
    "loft": "loft",
    "skyVilla": "skyVilla",
    "gardenApartment": "gardenApartment",
    "hotelApartment": "hotelApartment",
    "officeUnit": "officeUnit",
    "retailShop": "retailShop",
    "unknown": "unknown",

    // Arabic
    "استوديو": "studio",
    "غرفة واحدة": "1br",
    "غرفتين": "2br",
    "3 غرف": "3br",
    "4 غرف": "4br",
    "5 غرف": "5br",
    "6 غرف": "6br",
    "دوبلكس": "duplex",
    "تريبلكس": "triplex",
    "بنتهاوس": "penthouse",
    "تاون هاوس": "townhouse",
    "فيلا": "villa",
    "توين فيلا": "twinVilla",
    "فيلا متلاصقة": "semiDetachedVilla",
    "مبنى كامل": "fullBuilding",
    "منصة": "podium",
    "دور علوي": "loft",
    "سكاي فيلا": "skyVilla",
    "شقة بحديقة": "gardenApartment",
    "شقة فندقية": "hotelApartment",
    "مكتب": "officeUnit",
    "محل تجزئة": "retailShop",
    "غير معروف": "unknown",

    // French
    "1 chambre": "1br",
    "2 chambres": "2br",
    "3 chambres": "3br",
    "4 chambres": "4br",
    "5 chambres": "5br",
    "6 chambres": "6br",
    "maison de ville": "townhouse",
    "villa jumelée": "twinVilla",
    "villa semi-détachée": "semiDetachedVilla",
    "bâtiment complet": "fullBuilding",
    "villa au ciel": "skyVilla",
    "appartement avec jardin": "gardenApartment",
    "appartement hôtel": "hotelApartment",
    "unité de bureau": "officeUnit",
    "magasin": "retailShop",
    "inconnu": "unknown",

    // German
    "1 Schlafzimmer": "1br",
    "2 Schlafzimmer": "2br",
    "3 Schlafzimmer": "3br",
    "4 Schlafzimmer": "4br",
    "5 Schlafzimmer": "5br",
    "6 Schlafzimmer": "6br",
    "reihenhaus": "townhouse",
    "Doppelhaushälfte": "twinVilla",
    "halbfreistehende villa": "semiDetachedVilla",
    "vollständiges gebäude": "fullBuilding",
    "himmel villa": "skyVilla",
    "Gartenwohnung": "gardenApartment",
    "hotelapartment": "hotelApartment",
    "büroeinheit": "officeUnit",
    "einzelhandelsgeschäft": "retailShop",
    "unbekannt": "unknown",

    // Chinese
    "单间": "studio",
    "一居室": "1br",
    "两居室": "2br",
    "三居室": "3br",
    "四居室": "4br",
    "五居室": "5br",
    "六居室": "6br",
    "复式": "duplex",
    "三层公寓": "triplex",
    "顶层公寓": "penthouse",
    "联排别墅": "townhouse",
    "别墅": "villa",
    "双拼别墅": "twinVilla",
    "半独立别墅": "semiDetachedVilla",
    "整栋楼": "fullBuilding",
    "基座": "podium",
    "阁楼": "loft",
    "空中别墅": "skyVilla",
    "花园公寓": "gardenApartment",
    "酒店式公寓": "hotelApartment",
    "办公单元": "officeUnit",
    "零售店": "retailShop",
    "未知": "unknown",
  };


  // floorPlanTypes
  const floorPlanTypes = [
    { value: "studio", label: t("floorPlanTypes.studio") },
    { value: "1br", label: t("floorPlanTypes.1br") },
    { value: "2br", label: t("floorPlanTypes.2br") },
    { value: "3br", label: t("floorPlanTypes.3br") },
    { value: "4br", label: t("floorPlanTypes.4br") },
    { value: "5br", label: t("floorPlanTypes.5br") },
    { value: "6br", label: t("floorPlanTypes.6br") },
    { value: "duplex", label: t("floorPlanTypes.duplex") },
    { value: "triplex", label: t("floorPlanTypes.triplex") },
    { value: "penthouse", label: t("floorPlanTypes.penthouse") },
    { value: "townhouse", label: t("floorPlanTypes.townhouse") },
    { value: "villa", label: t("floorPlanTypes.villa") },
    { value: "twinVilla", label: t("floorPlanTypes.twinVilla") },
    { value: "semiDetachedVilla", label: t("floorPlanTypes.semiDetachedVilla") },
    { value: "fullBuilding", label: t("floorPlanTypes.fullBuilding") },
    { value: "podium", label: t("floorPlanTypes.podium") },
    { value: "loft", label: t("floorPlanTypes.loft") },
    { value: "skyVilla", label: t("floorPlanTypes.skyVilla") },
    { value: "gardenApartment", label: t("floorPlanTypes.gardenApartment") },
    { value: "hotelApartment", label: t("floorPlanTypes.hotelApartment") },
    { value: "officeUnit", label: t("floorPlanTypes.officeUnit") },
    { value: "retailShop", label: t("floorPlanTypes.retailShop") },
    { value: "unknown", label: t("floorPlanTypes.unknown") },
  ];

  // Properly defined projectTypeKeyMap with Arabic translations
  const projectTypeKeyMap = {
    // English
    "apartments": "apartments",
    "villas": "villas",
    "townhouses": "townhouses",
    "penthouses": "penthouses",
    "duplex": "duplex",
    "studios": "studios",
    "offices": "offices",
    "malls": "malls",
    "towers": "towers",
    "retailShops": "retailShops",
    "hotels": "hotels",
    "factories": "factories",
    "warehouses": "warehouses",
    "industrialZones": "industrialZones",
    "workshops": "workshops",
    "resorts": "resorts",
    "touristVillages": "touristVillages",
    "parks": "parks",
    "marinasWaterfrontProjects": "marinasWaterfrontProjects",
    "educationalFacilities": "educationalFacilities",
    "mosquesChurches": "mosquesChurches",
    "studio": "studio",
    "1br": "1br",
    "2br": "2br",
    "3br": "3br",
    "4br": "4br",
    "5br": "5br",
    "6br": "6br",
    "triplex": "triplex",
    "penthouse": "penthouse",
    "townhouse": "townhouse",
    "villa": "villa",
    "twinVilla": "twinVilla",
    "semiDetachedVilla": "semiDetachedVilla",
    "fullBuilding": "fullBuilding",
    "podium": "podium",
    "loft": "loft",
    "skyVilla": "skyVilla",
    "gardenApartment": "gardenApartment",
    "hotelApartment": "hotelApartment",
    "officeUnit": "officeUnit",
    "retailShop": "retailShop",
    "unknown": "unknown",

    // Arabic
    "شقق": "apartments",
    "فلل": "villas",
    "تاون هاوس": "townhouses",
    "بنتهاوس": "penthouses",
    "دوبلكس": "duplex",
    "استوديوهات": "studios",
    "مكاتب": "offices",
    "مولات": "malls",
    "أبراج": "towers",
    "محلات تجزئة": "retailShops",
    "فنادق": "hotels",
    "مصانع": "factories",
    "مستودعات": "warehouses",
    "مناطق صناعية": "industrialZones",
    "ورش عمل": "workshops",
    "منتجعات": "resorts",
    "قرى سياحية": "touristVillages",
    "حدائق": "parks",
    "مشاريع الواجهة البحرية": "marinasWaterfrontProjects",
    "مرافق تعليمية": "educationalFacilities",
    "مساجد وكنائس": "mosquesChurches",
    "استوديو": "studio",
    "غرفة واحدة": "1br",
    "غرفتين": "2br",
    "3 غرف": "3br",
    "4 غرف": "4br",
    "5 غرف": "5br",
    "6 غرف": "6br",
    "تريبلكس": "triplex",
    "فيلا": "villa",
    "توين فيلا": "twinVilla",
    "فيلا متلاصقة": "semiDetachedVilla",
    "مبنى كامل": "fullBuilding",
    "منصة": "podium",
    "دور علوي": "loft",
    "سكاي فيلا": "skyVilla",
    "شقة بحديقة": "gardenApartment",
    "شقة فندقية": "hotelApartment",
    "مكتب": "officeUnit",
    "محل تجزئة": "retailShop",
    "غير معروف": "unknown",

    // French
    "appartements": "apartments",
    "maisons de ville": "townhouses",
    "bureaux": "offices",
    "centres commerciaux": "malls",
    "tours": "towers",
    "boutiques": "retailShops",
    "hôtels": "hotels",
    "usines": "factories",
    "entrepôts": "warehouses",
    "zones industrielles": "industrialZones",
    "ateliers": "workshops",
    "stations balnéaires": "resorts",
    "villages touristiques": "touristVillages",
    "parcs": "parks",
    "projets en bord de mer": "marinasWaterfrontProjects",
    "établissements éducatifs": "educationalFacilities",
    "mosquées et églises": "mosquesChurches",
    "1 chambre": "1br",
    "2 chambres": "2br",
    "3 chambres": "3br",
    "4 chambres": "4br",
    "5 chambres": "5br",
    "6 chambres": "6br",
    "villa jumelée": "twinVilla",
    "villa semi-détachée": "semiDetachedVilla",
    "bâtiment complet": "fullBuilding",
    "villa au ciel": "skyVilla",
    "appartement avec jardin": "gardenApartment",
    "appartement hôtel": "hotelApartment",
    "unité de bureau": "officeUnit",
    "magasin": "retailShop",
    "inconnu": "unknown",

    // German
    "wohnungen": "apartments",
    "villen": "villas",
    "stadthäuser": "townhouses",
    "penthäuser": "penthouses",
    "büros": "offices",
    "einkaufszentren": "malls",
    "türme": "towers",
    "einzelhandelsgeschäfte": "retailShops",
    "fabriken": "factories",
    "lagerhäuser": "warehouses",
    "industriegebiete": "industrialZones",
    "werkstätten": "workshops",
    "ferienanlagen": "resorts",
    "touristische dörfer": "touristVillages",
    "marinas und wasserfrontprojekte": "marinasWaterfrontProjects",
    "bildungseinrichtungen": "educationalFacilities",
    "moscheen und kirchen": "mosquesChurches",
    "1 schlafzimmer": "1br",
    "2 schlafzimmer": "2br",
    "3 schlafzimmer": "3br",
    "4 schlafzimmer": "4br",
    "5 schlafzimmer": "5br",
    "6 schlafzimmer": "6br",
    "doppelhaushälfte": "twinVilla",
    "halbfreistehende villa": "semiDetachedVilla",
    "vollständiges gebäude": "fullBuilding",
    "sky villa": "skyVilla",
    "gartenwohnung": "gardenApartment",
    "hotelapartment": "hotelApartment",
    "büroeinheit": "officeUnit",
    "einzelhandelsgeschäft": "retailShop",
    "unbekannt": "unknown",

    // Chinese
    "公寓": "apartments",
    "别墅": "villas",
    "联排别墅": "townhouses",
    "顶层公寓": "penthouses",
    "复式公寓": "duplex",
    "单间": "studios",
    "办公室": "offices",
    "购物中心": "malls",
    "塔楼": "towers",
    "零售店": "retailShops",
    "酒店": "hotels",
    "工厂": "factories",
    "仓库": "warehouses",
    "工业区": "industrialZones",
    "车间": "workshops",
    "度假村": "resorts",
    "旅游村": "touristVillages",
    "公园": "parks",
    "码头及滨水项目": "marinasWaterfrontProjects",
    "教育设施": "educationalFacilities",
    "清真寺和教堂": "mosquesChurches",
    "一居室": "1br",
    "两居室": "2br",
    "三居室": "3br",
    "四居室": "4br",
    "五居室": "5br",
    "六居室": "6br",
    "三层公寓": "triplex",
    "双拼别墅": "twinVilla",
    "半独立别墅": "semiDetachedVilla",
    "整栋楼": "fullBuilding",
    "基座": "podium",
    "阁楼": "loft",
    "空中别墅": "skyVilla",
    "花园公寓": "gardenApartment",
    "酒店式公寓": "hotelApartment",
    "办公单元": "officeUnit",
    "未知": "unknown",
  };

  // Show reset button only when there are filters
  const projectTypes = [
      { value: "apartments", label: t("projectTypes.apartments") },
      { value: "villas", label: t("projectTypes.villas") },
      { value: "townhouses", label: t("projectTypes.townhouses") },
      { value: "penthouses", label: t("projectTypes.penthouses") },
      { value: "duplex", label: t("projectTypes.duplex") },
      { value: "studios", label: t("projectTypes.studios") },
      { value: "offices", label: t("projectTypes.offices") },
      { value: "malls", label: t("projectTypes.malls") },
      { value: "towers", label: t("projectTypes.towers") },
      { value: "retailShops", label: t("projectTypes.retailShops") },
      { value: "hotels", label: t("projectTypes.hotels") },
      { value: "factories", label: t("projectTypes.factories") },
      { value: "warehouses", label: t("projectTypes.warehouses") },
      { value: "industrialZones", label: t("projectTypes.industrialZones") },
      { value: "workshops", label: t("projectTypes.workshops") },
      { value: "resorts", label: t("projectTypes.resorts") },
      { value: "touristVillages", label: t("projectTypes.touristVillages") },
      { value: "parks", label: t("projectTypes.parks") },
      { value: "marinasWaterfrontProjects", label: t("projectTypes.marinasWaterfrontProjects") },
      { value: "educationalFacilities", label: t("projectTypes.educationalFacilities") },
      { value: "mosquesChurches", label: t("projectTypes.mosquesChurches") },
      { value: "1br", label: t("propertyTypes.1br") },
      { value: "2br", label: t("propertyTypes.2br") },
      { value: "3br", label: t("propertyTypes.3br") },
      { value: "4br", label: t("propertyTypes.4br") },
      { value: "5br", label: t("propertyTypes.5br") },
      { value: "6br", label: t("propertyTypes.6br") },
      { value: "triplex", label: t("propertyTypes.triplex") },
      { value: "twinVilla", label: t("propertyTypes.twinVilla") },
      { value: "semiDetachedVilla", label: t("propertyTypes.semiDetachedVilla") },
      { value: "fullBuilding", label: t("propertyTypes.fullBuilding") },
      { value: "podium", label: t("propertyTypes.podium") },
      { value: "loft", label: t("propertyTypes.loft") },
      { value: "skyVilla", label: t("propertyTypes.skyVilla") },
      { value: "gardenApartment", label: t("propertyTypes.gardenApartment") },
      { value: "hotelApartment", label: t("propertyTypes.hotelApartment") },
      { value: "officeUnit", label: t("propertyTypes.officeUnit") },
      { value: "retailShop", label: t("propertyTypes.retailShop") },
      { value: "unknown", label: t("propertyTypes.unknown") },
  ];

  // Item Option Key Mapping
  const itemOptionKeyMap = {
    // English to key
    "residential": "residential",
    "commercial": "commercial",
    "industrial": "industrial",
    "entertaining": "entertaining",
    "educational": "educational",
    // Arabic to key
    "سكني": "residential",
    "تجاري": "commercial",
    "صناعي": "industrial",
    "ترفيهي": "entertaining",
    "تعليمي": "educational",
    // French to key
    "résidentiel": "residential",
    "industriel": "industrial",
    "de divertissement": "entertaining",
    "éducatif": "educational",
    // German to key
    "wohnimmobilie": "residential",
    "gewerbeimmobilie": "commercial",
    "industrieimmobilie": "industrial",
    "unterhaltungsimmobilie": "entertaining",
    "bildungsimmobilie": "educational",
    // Chinese to key
    "住宅": "residential",
    "商业": "commercial",
    "工业": "industrial",
    "娱乐": "entertaining",
    "教育": "educational",
  };

  // Item Option Value Mapping
  const statusKeyMap = {
    // English to key
    "availabel": "availabel",
    "sold": "sold",
    "pending": "pending",
    "rented": "rented",
    "unknown": "unknown",
    "presale": "presale", // Added pre-sale status
    "under construction": "under construction", // Added under construction status
    // Arabic to key
    "متاح": "availabel",
    "مباع": "sold",
    "معلق": "pending",
    "مستأجر": "rented",
    "غير معروف": "unknown",
    "قيد الإعلان": "presale", // Added pre-sale status
    "قيد الإنشاء": "under construction", // Added under construction status
    // French to key
    "disponible": "availabel",
    "vendu": "sold",
    "en attente": "pending",
    "loué": "rented",
    "inconnu": "unknown",
    "en pré vente": "presale", // Added pre-sale status
    "en construction": "under construction", // Added under construction status
    // German to key
    "verfügbar": "availabel",
    "verkauft": "sold",
    "in Vorbereitung": "pending",
    "vermietet": "rented",
    "unbekannt": "unknown",
    "in Vorverkauf": "presale", // Added pre-sale status
    "im Bau": "under construction", // Added under construction status
    // Chinese to key
    "可用": "availabel",
    "已售": "sold",
    "待定": "pending",
    "已租": "rented",
    "未知": "unknown",
    "预售": "presale", // Added pre-sale status
    "在建": "under construction", // Added under construction status
  };
  
  // Item Status
  const itemStatus = [
      { id: "available", name: t("statusTypes.available") },
      { id: "sold", name: t("statusTypes.sold") },
      { id: "pending", name: t("statusTypes.pending") },
      { id: "rented", name: t("statusTypes.rented") },
      { id: "unknown", name: t("statusTypes.unknown") },
      { id: "presale", name: t("statusTypes.presale") }, // Added pre-sale status
      { id: "under construction", name: t("statusTypes.under construction") }, // Added under construction status
  ];
  // Item Amenities
  const amenities = [
      { value: "pool", label: t("dashboard.pool") },
      { value: "gym", label: t("dashboard.gym") },
      { value: "parking", label: t("dashboard.parking") },
      { value: "garden", label: t("dashboard.garden") },
      { value: "elevator", label: t("dashboard.elevator") },
      { value: "wifi", label: t("dashboard.wifi") },
      { value: "laundry", label: t("dashboard.laundry") },
      { value: "petFriendly", label: t("dashboard.petFriendly") },
  ];
  // Item Options
  const sortOptions = [
      { value: "priceLowHigh", label: t("Price(LowtoHigh)") },
      { value: "priceHighLow", label: t("Price(HightoLow)") },
      { value: "newest", label: t("NewestListings") },
      { value: "oldest", label: t("OldestListings") },
  ];


  // Property Type Key Mapping
  const propertyTypeKeyMap = {
    // English to key
    "apartment": "apartment",
    "villa": "villa",
    "townhouse": "townhouse",
    "penthouse": "penthouse",
    "studio": "studio",
    "office": "office",
    "duplex": "duplex",
    "other": "other",
    "unknown": "unknown",

    // Arabic to key
    "شقة": "apartment", // apartment
    "فيلا": "villa", // villa
    "تاون هاوس": "townhouse", // townhouse
    "بنتهاوس": "penthouse", // penthouse
    "استوديو": "studio", // studio
    "مكتب": "office", // office
    "دوبلكس": "duplex", // duplex
    "أخرى": "other", // other
    "غير معروف": "unknown", // unknown

    // French to key
    "appartement": "apartment", // apartment
    "maison de ville": "townhouse", // townhouse
    "bureau": "office", // office
    "autre": "other", // other
    "inconnu": "unknown", // unknown
    
    // German to key
    "wohnung": "apartment", // apartment
    "reihenhaus": "townhouse", // townhouse
    "büro": "office", // office
    "doppelhaus": "duplex", // duplex
    "anderes": "other", // other
    "unbekannt": "unknown", // unknown

    // Chinese to key
    "公寓": "apartment", // apartment
    "别墅": "villa", // villa
    "联排别墅": "townhouse", // townhouse
    "顶层公寓": "penthouse", // penthouse
    "单间": "studio", // studio
    "办公室": "office", // office
    "复式": "duplex", // duplex
    "其他": "other", // other
    "未知": "unknown", // unknown
  };


  // Show reset button only when there are filters
  const propertyTypes = [
      { id: "apartment", name: t("propertyTypes.apartment") },
      { id: "villa", name: t("propertyTypes.villa") },
      { id: "townhouse", name: t("propertyTypes.townhouse") },
      { id: "penthouse", name: t("propertyTypes.penthouse") },
      { id: "duplex", name: t("propertyTypes.duplex") },
      { id: "studio", name: t("propertyTypes.studio") },
      { id: "office", name: t("propertyTypes.office") },
      { id: "unknown", name: t("propertyTypes.unknown") },
      { value: "1br", label: t("floorPlanTypes.1br") },
      { value: "2br", label: t("floorPlanTypes.2br") },
      { value: "3br", label: t("floorPlanTypes.3br") },
      { value: "4br", label: t("floorPlanTypes.4br") },
      { value: "5br", label: t("floorPlanTypes.5br") },
      { value: "6br", label: t("floorPlanTypes.6br") },
      { value: "triplex", label: t("floorPlanTypes.triplex") },
      { value: "twinVilla", label: t("floorPlanTypes.twinVilla") },
      { value: "semiDetachedVilla", label: t("floorPlanTypes.semiDetachedVilla") },
      { value: "fullBuilding", label: t("floorPlanTypes.fullBuilding") },
      { value: "podium", label: t("floorPlanTypes.podium") },
      { value: "loft", label: t("floorPlanTypes.loft") },
      { value: "skyVilla", label: t("floorPlanTypes.skyVilla") },
      { value: "gardenApartment", label: t("floorPlanTypes.gardenApartment") },
      { value: "hotelApartment", label: t("floorPlanTypes.hotelApartment") },
      { value: "officeUnit", label: t("floorPlanTypes.officeUnit") },
      { value: "retailShop", label: t("floorPlanTypes.retailShop") }
  ];
 
// Dispatch
const dispatch = useDispatch();
// navigate
const navigate = useNavigate();
// Button State
const [btnState, setBtnState] = useState();
// active Nav Item State
const [activeNav, setActiveNav] = useState('/');
const [showMiniChat, setShowMiniChat] = useState(false);
const [showChatBot, setShowChatBot] = useState(false);
const [editMiniChat, setEditMiniChat] = useState(false);
const [showCompareIcon, setShowCompareIcon] = useState(false);
const [activeUser, setActiveUser] = useState(null);
const [showUserChat, setShowUserChat] = useState(false);
// State Of Location path Name
const [mainLink, setMainLink] = useState(false);
const pathName = window.location.pathname;
// Order State 
const [orderState, setOrderState] = useState(()=> t("all"));
const [sceneXmlPath, setSceneXmlPath] = useState(null);
// Order Video State
const [orderVideoState, setOrderVideoState] = useState(()=> t("all"));
// Property Order State 
const [itemOrderState, setItemOrderState] = useState(()=> t("all"));
// option State 
const [optionState, setOptionState] = useState("residential");
// Join State
const [joinState, setJoinState] = useState(true);
// profile State
const [profile, setProfile] = useState(initialState);
// profile Image State
const [profileImage, setProfileImage] = useState(null);
// profile imagePreview State
const [imagePreview, setImagePreview] = useState(null);
 // Preview for image
const [itemMediaPreview, setItemMediaPreview] = useState(null);
const [Background, setBackground] = useState(false);
 // Preview for video
const [itemVideoPreview, setItemVideoPreview] = useState(null);
 // State for image or video
const [itemMedia, setItemMedia] = useState(null);

// State of startChatBot 
const [startChatBot, setStartChatBot] = useState(false);

const [backToTop, setBackToTop] = useState(false);

const [error, setError] = useState(null);
const [isLoading, setIsLoading] = useState(true);
// Chat Bot Loading State
const [isChatBotLoading, setIsChatBotLoading] = useState(false);
const [isRecordingLoading, setIsRecordingLoading] = useState(false);

// commnet State 
const [showCommentInput, setShowCommentInput] = useState(false);
// Anchor Element States
const [anchorEl, setAnchorEl] = useState(null);
//Begin Pagination
const [currentVideos, setCurrentVideos] = useState([]);
const [currentItems, setCurrentItems] = useState([]);
const [currentDevelopers, setCurrentDevelopers] = useState([]);
const [currentBlogs, setCurrentBlogs] = useState([]);
// option num State
const [optionNumState, setOptionNumState] = useState(0);

// status num State
const [statusNumState, setStatusNumState] = useState(0);
// Option order State 
const [optionOrderState, setOptionOrderState] = useState(()=> t("all"));


// Developer order State 
const [developerOrderState, setDeveloperOrderState] = useState(()=> t("all"));

// status order State 
const [statusOrderState, setStatusOrderState] = useState(()=> t("all"));

// Search State
const [search, setSearch] = useState("");
// category State
const [categoryState, setCategoryState] = useState(()=> t("all"));
// blogCategory State
const [blogCategory, setBlogCategory] = useState(()=> t("all"));
const propertyRating = useSelector((state) => state.property.rating);
const [rating, setRating] = useState(propertyRating || 0);
// projectType State
const [projectTypeState, setProjectTypeState] = useState(()=> t("all"));
// num State
const [numState, setNumState] = useState(0);

// propertyNum State
const [itemNumState, setItemNumState] = useState(0);
// for property
const [userPropertyFavoritesMap, setUserPropertyFavoritesMap] = useState({});
const [userPropertyCompareMap, setUserPropertyCompareMap] = useState({});
// for project
const [userProjectFavoritesMap, setUserProjectFavoritesMap] = useState({});
const [userProjectCompareMap, setUserProjectCompareMap] = useState({});
  // State for image and preview
  const [itemImage, setItemImage] = useState(null);
  const [itemImagePreview, setItemImagePreview] = useState(null);
  // State for floorPlanImage and preview
  const [floorPlanImageState, setFloorPlanImageState] = useState(null);
  const [floorPlanPreview, setFloorPlanPreview] = useState(null);
  const [floorPlanPreviews, setFloorPlanPreviews] = useState([]);
  const [floorPlanPreviewsProperty, setFloorPlanPreviewsProperty] = useState([]);
  const [itemFloorPlanPropertyImage, setItemFloorPlanPropertyImage] = useState(null);
  const [itemFloorPlanProjectImage, setItemFloorPlanProjectImage] = useState(null);
  // State for itemSlideImages and preview
  const [itemSlideImages, setItemSlideImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  // State for itemThreeDImages and preview
  const [itemThreeDImages, setItemThreeDImages] = useState([]);
  const [threeDImagePreviews, setThreeDImagePreviews] = useState([]);
  // State for itemVideo and preview
  const [itemVideo, setItemVideo] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  // State for documentFile and preview
  const [documentFile, setDocumentFile] = useState(null);
  const [documentPreview, setDocumentPreview] = useState(null);
  
  // State for Chat Bot Messages
  const [chatBotMessages, setChatBotMessages] = useState([]);
  // Use Redux selectors for the authenticated user's lists
  const userPropertyFavorites = useSelector(selectUserFavorites) || [];
  const userPropertyCompares = useSelector(selectUserCompares) || [];

  // Use Redux selectors for the authenticated user's lists for projects
  const userProjectFavorites = useSelector(selectUserProjectFavorites) || [];
  const userProjectCompares = useSelector(selectUserProjectCompares) || [];

  // State of online users
  const [onlineUsers, setOnlineUsers] = useState({});
// Fetch user favorites and compares when user logs in
useEffect(() => {
  if (user && user._id) {
    dispatch(getUserFavorites(user._id));
    dispatch(getUserCompares(user._id));
  }
}, [dispatch, user]);

// Fetch user favorites and compares when user logs in
useEffect(() => {
  if (user && user._id) {
    dispatch(getUserProjectFavorites(user._id));
    dispatch(getUserProjectCompares(user._id));
  }
}, [dispatch, user]);

  useLayoutEffect(() => {
    if (user) {
      setProfile({
        ...profile,
        name: user.name,
        email: user.email,
        phone: user.phone,
        photo: user.photo,
        bio: user.bio,
        role: user.role,
        isVerified: user.isVerified,
      });
    }
  }, [user]);
useEffect(() => {
  // Set mainLink to true if pathName is not "/"
  setMainLink(pathName !== '/');
}, [pathName]);

// State for favorite and compare modals
  const [openFav, setOpenFav] = useState(false);
  const [openCmp, setOpenCmp] = useState(false);
  const [anchorRegister, setAnchorRegister] = useState(false);

  
  // Memoize the handleAccountClose function to avoid re-creating it on every render
  const handleAccountClose = useCallback(() => {
    setAnchorEl(null);
  }, [setAnchorEl]);

  const handleRegisterationClick = () => {
    setAnchorRegister(true);
  };
// toggleTab Function
const toggleTab = useCallback((order) => {
  setOrderState(order);
}, []);

// togglePropertyOption Function
const togglePropertyOption = useCallback((order) => {
  setOptionState(order);
}, []);

// Memoize the goToRegister function to avoid re-creating it on every render
const goToRegister = useCallback(() => {
  setAnchorRegister(true); // Open the modal/drawer
  toggleTab("signUp");
  handleAccountClose();
}, [setAnchorRegister, toggleTab, handleAccountClose]);

  // Memoize the goToLogin function to avoid re-creating it on every render
  const goToLogin = useCallback(() => {
    setAnchorRegister(true); // Open the modal/drawer
    toggleTab("login");
    handleAccountClose();
  }, [setAnchorRegister, toggleTab, handleAccountClose]);

    // Memoize the goToLogin function to avoid re-creating it on every render
  const handleGoToLogin = useCallback(() => {
    navigate("/");
    setAnchorRegister(true); // Open the modal/drawer
    toggleTab("login");
    handleAccountClose();
  }, [setAnchorRegister, toggleTab, handleAccountClose, navigate]);


  // Memoize the logoutUser function to avoid re-creating it on every render
  const logoutUser = useCallback(async () => {
    setJoinState(true);
    dispatch(RESET());
    dispatch(RESET_USER_LISTS());
    await dispatch(logout());
    Navigate("/");
    handleAccountClose();
  }, [dispatch, setJoinState, handleAccountClose, Navigate]);


  //getBlogs
  const blogs = useSelector((state) => state.blog.blogs || []);

  // Get Blogs
  useEffect(() => {
    dispatch(getBlogs());
  }, [dispatch, currentLanguage]);

  // Set Blogs Number State
  const [blogsNumState, setBlogsNumState] = useState(blogs ? blogs?.length : null);

  // End Blogs Content


  // Properties Content
   //Properties
    const properties = useSelector((state) => state.property.properties || []);
  

    // Effect of getting condition
    useEffect(() => {
      dispatch(getProperties());

    }, [dispatch, currentLanguage]);

  // End properties Content


  //Projects
  const projects = useSelector((state) => state.project.projects || []);

  useEffect(() => {
    dispatch((
      getProjects()
    ));
  }, [dispatch, currentLanguage]);
  // End projects Content


  // Videos Content
  //getVideos
  const { videos } = useSelector(
    (state) => state.video
    );
  
  useEffect(() => {
    dispatch(getVideos());

  }, [dispatch, currentLanguage]);


  const [videosNumState, setVideosNumState] = useState(videos ? videos?.length : null);
  
    // End Videos Content



      // Developers Content
  //getDevelopers
  const { developers } = useSelector(
    (state) => state.developer
    );
  
  useEffect(() => {
    dispatch(getDevelopers());

  }, [dispatch, currentLanguage]);

  // Scroll Handling Nav Effect
  useEffect(() => {
    window.addEventListener("scroll", ()=>{
      if(window.scrollY > 80) {
        }
        if(window.scrollY > 100) {
        setBackToTop(true)
        }
        else {
        setBackToTop(false)
        }
    })
    }, []);


  // Button Handling Function
  const btnHandling = (state)=>{
    setBtnState(state);
  };


  // Auth State select
  const { isLoggedIn } = useSelector((state) => state.auth);

  // Join title changing on Condition
  useEffect(() => {
    setJoinState(!isLoggedIn);
  }, [isLoggedIn, setJoinState]);


  // Function to shorten text
  const shortenText = useCallback((text, n) => {
    if (text.length > n) {
      return text.substring(0, n).concat("...");
    }
    return text;
  }, []);


    // Add to favorites handler
    const addPropertyToFavorites = async (item) => {
      if (!user) {
        alert("Please login to add to favorites");
        goToLogin();
        return;
      }
      try {
        // Use id or _id
        const propertyId = item.id || item._id;
        await dispatch(addToFavorite({ itemId: propertyId, userId: user.id })).unwrap();
      } catch (error) {
        console.error("Error adding item to favorites:", error);
        alert("Failed to add item to favorites.");
      }
    };
    // Add to compare handler
    const addPropertyToComparisons = async (item) => {
      if (!user) {
        alert("Please login to add to comparisons");
        goToLogin();
        return;
      }
      try {
        // Use id or _id for compatibility
        const propertyId = item.id || item._id;
        await dispatch(addToCompare({ itemId: propertyId, userId: user.id })).unwrap();
        setShowCompareIcon(true);
      } catch (error) {
        console.error("Error adding item to comparisons:", error);
        alert("Failed to add item to comparisons.");
      }
    };
    // Remove item from favorites
    const removePropertyFromFavorites = useCallback(
      async (id) => {
        try {
          await dispatch(removeFromFavorite({ itemId: id, userId: user.id })).unwrap();
        } catch (error) {
          console.error("Error removing item from favorites:", error);
          alert("Failed to remove item from favorites.");
        }
      },
      [dispatch, user]
    );
    // Remove item from compare
      const removePropertyFromCompares = useCallback(
      async (id) => {
        try {
          await dispatch(removeFromCompare({ itemId: id, userId: user.id })).unwrap();
        } catch (error) {
          console.error("Error removing item from compare:", error);
          alert("Failed to remove item from compare.");
        }
      },
      [dispatch, user]
    );

    // Project
    // Add to favorites handler
    const addProjectToFavorites = async (item) => {
      if (!user) {
        alert("Please login to add to favorites");
        goToLogin();
        return;
      }
      try {
        // Use id or _id
        const projectId = item.id || item._id;
        await dispatch(addProjectToFavorite({ itemId: projectId, userId: user.id })).unwrap();
      } catch (error) {
        console.error("Error adding item to favorites:", error);
        alert("Failed to add item to favorites.");
      }
    };
    // Add to compare handler
    const addProjectToComparisons = async (item) => {
      if (!user) {
        alert("Please login to add to comparisons");
        goToLogin();
        return;
      }
      try {
        // Use id or _id for compatibility
        const projectId = item.id || item._id;
        await dispatch(addProjectToCompare({ itemId: projectId, userId: user.id })).unwrap();
        setShowCompareIcon(true);
        
      } catch (error) {
        console.error("Error adding item to comparisons:", error);
        alert("Failed to add item to comparisons.");
      }
    };
    // Remove item from favorites
    const removeProjectFromFavorites = useCallback(
      async (id) => {
        try {
          await dispatch(removeProjectFromFavorite({ itemId: id, userId: user.id })).unwrap();
        } catch (error) {
          console.error("Error removing item from favorites:", error);
          alert("Failed to remove item from favorites.");
        }
      },
      [dispatch, user]
    );
    // Remove item from compare
      const removeProjectFromCompares = useCallback(
        async (id) => {
          try {
            await dispatch(removeProjectFromCompare({ itemId: id, userId: user.id })).unwrap();
          } catch (error) {
            console.error("Error removing item from compare:", error);
            alert("Failed to remove item from compare.");
          }
        },
        [dispatch, user]
    );

  // clear All Favorites
  const clearAllFavorites = useCallback(async () => {
      try {
          // Ensure user._id is defined before dispatching
          if (user && user._id) {
              await dispatch(clearPropertyFavorites({ userId: user._id })).unwrap();
              await dispatch(clearProjectFavorites({ userId: user._id })).unwrap();
              console.log("Successfully cleared all favorites.");
          } else {
              throw new Error("User ID is not available.");
          }
      } catch (error) {
          console.error("Error clearing all favorites:", error);
          alert("Failed to clear all favorites. Please check the console for more details.");
      }
  }, [dispatch, user]);


  // clear All Compares
  const clearAllCompares = useCallback(async () => {
      try {
          // Ensure user._id is defined before dispatching
          if (user && user._id) {
              await dispatch(clearPropertyCompares({ userId: user._id })).unwrap();
              await dispatch(clearProjectCompares({ userId: user._id })).unwrap();
              console.log("Successfully cleared all compares.");
          } else {
              throw new Error("User ID is not available.");
          }
      } catch (error) {
          console.error("Error clearing all compares:", error);
          alert("Failed to clear all compares. Please check the console for more details.");
      }
  }, [dispatch, user]);

    // toggleCommentInput
    const toggleCommentInput = () => {
        setShowCommentInput((prev) => !prev); // Toggle the visibility of the textarea
    };


  // Permission check function (customize as needed)
  const canSeeAdminRoles = (profile) => {
    return ['superadmin', 'admin', 'author'].includes(profile.role?.toLowerCase());
  };


    const onRate = async (newRating, item) => {
        if (!user) {
          alert("Please login to rate this property");
          goToLogin();
          return;
        }

        // Allow users to remove their rating by clicking the same star
        if (newRating === rating) {
            newRating = 0; // Reset rating if the same star is clicked
        }

        // Log the new rating value and item details for debugging
        console.log("[onRate] New Rating:", newRating);
        console.log("[onRate] Item Details:", item);

        // Validate the new rating before dispatching
        if (newRating < 0 || newRating > 5) {
            alert("Invalid rating. Please select a rating between 1 and 5.");
            return;
        }

        try {
            // Use id or _id
            const propertyId = item.id || item._id; // Ensure compatibility with both id and _id
            console.log("[onRate] Dispatching rateProperty with:", { itemId: propertyId, userId: user.id, rating: newRating });

            // Dispatch the rating action
            await dispatch(rateProperty({ itemId: propertyId, userId: user.id, rating: newRating })).unwrap();
            setRating(newRating); // Update local state after successful rating
        } catch (error) {
            console.error("[onRate] Error rating item:", error);
            alert("Failed to rate the property. Please try again.");
        }
    };

    const onProjectRate = async (newRating, item) => {
        if (!user) {
          alert("Please login to rate this project");
          goToLogin();
          return;
        }

        // Allow users to remove their rating by clicking the same star
        if (newRating === rating) {
            newRating = 0; // Reset rating if the same star is clicked
        }

        // Log the new rating value for debugging
        console.log("New Rating:", newRating);

        // Validate the new rating before dispatching
        if (newRating < 0 || newRating > 5) {
            alert("Invalid rating. Please select a rating between 1 and 5.");
            return;
        }

        try {
            // Use id or _id
            const projectId = item.id || item._id;
            // Dispatch the rating action
            await dispatch(rateProject({ itemId: projectId, userId: user.id, rating: newRating })).unwrap();
            setRating(newRating); // Update local state after successful rating
        } catch (error) {
            console.error("Error rating item:", error);
            alert("Failed to rate the property. Please try again.");
        }
    };


      const mainItems = getItems();
      // Memoize the header items to avoid re-creating them on every render
      const mainLinks = useMemo(() => {
        return mainItems.filter(item => item).map((item) => {
          if (i18n.language === "ar") {
            return {
              id: item.id,
              title: item.title_ar,
              href: item.href,
            };
          } else if (i18n.language === "fr") {
            return {
              id: item.id,
              title: item.title_fr,
              href: item.href,
            };
          } else if (i18n.language === "de") {
            return {
              id: item.id,
              title: item.title_de,
              href: item.href,
            };
          } else if (i18n.language === "zh") {
            return {
              id: item.id,
              title: item.title_zh,
              href: item.href,
            };
          }
          return item;
        });
      }, [i18n.language, mainItems]);
    

  // Establish socket connection
  // useEffect(() => {
  //     if (user && user._id) {
  //         const socket = io(BACKEND_URL, {
  //             query: { userId: user._id }
  //         });

  //         socket.on('connect', () => {
  //             console.log('Connected to server');
  //             socket.emit('userConnected', user._id);
  //         });

  //         socket.on('userConnected', (userId) => {
  //             console.log(`User connected on client: ${userId}`);
  //             setOnlineUsers((prev) => ({
  //                 ...prev,
  //                 [userId]: true
  //             }));
  //         });

  //         socket.on('userDisconnected', (userId) => {
  //             console.log(`User disconnected on client: ${userId}`);
  //             setOnlineUsers((prev) => {
  //                 const updated = { ...prev };
  //                 delete updated[userId];
  //                 return updated;
  //             });
  //         });
  //         return () => {
  //             socket.disconnect();
  //         };
  //     } else {
  //         console.warn("User is not authenticated or user ID is not available.");
  //     }
  // }, [user]);


  return (
    <Context.Provider 
      value={{
          user,
          mainLinks,
          isLTR,
          language,
          setLanguage,
          onRate,
          onProjectRate,
          rating,
          setRating,
          mainLink,
          orderVideoState, 
          setOrderVideoState,
          backToTop,
          btnState, 
          btnHandling, 
          activeNav,
          setActiveNav, 
          orderState,
          toggleTab, 
          joinState,
          setJoinState, 
          profile, 
          setProfile, 
          profileImage, 
          setProfileImage, 
          imagePreview, 
          setImagePreview,
          i18n,
          t,
          colors,
          error,
          isLoading,
          setIsLoading,
          isChatBotLoading, 
          setIsChatBotLoading,
          isRecordingLoading,
          setIsRecordingLoading,
          setError,
          shortenText,
          currentVideos,
          setCurrentVideos,
          currentItems,
          setCurrentItems,
          currentBlogs,
          setCurrentBlogs,
          itemOrderState,
          setItemOrderState,
          itemNumState,
          propertyTypeKeyMap,
          propertyTypes,
          optionNumState, setOptionNumState,
          statusNumState, setStatusNumState,
          optionOrderState, setOptionOrderState,
          developerOrderState, 
          setDeveloperOrderState,
          statusOrderState, setStatusOrderState,
          setItemNumState,
          search,
          setSearch,
          categoryState,
          setCategoryState,
          blogCategory, 
          setBlogCategory,
          projectTypeState,
          setProjectTypeState,
          floorPlanTypes,
          floorPlanTypeKeyMap,
          numState,
          blogsNumState,
          currentDevelopers, 
          setCurrentDevelopers,
          setBlogsNumState,
          videosNumState,
          setVideosNumState,
          blogs,
          videos,
          developers,
          properties,
          projects,
          openFav,
          setOpenFav,
          openCmp,
          setOpenCmp,
          addPropertyToFavorites,
          addPropertyToComparisons,
          removePropertyFromFavorites,
          removePropertyFromCompares,
          userPropertyFavoritesMap,
          setUserPropertyFavoritesMap,
          userPropertyCompareMap,
          setUserPropertyCompareMap,
          userPropertyFavorites,
          userPropertyCompares,
          addProjectToFavorites,
          addProjectToComparisons,
          removeProjectFromFavorites,
          removeProjectFromCompares,
          userProjectFavoritesMap, 
          setUserProjectFavoritesMap,
          userProjectCompareMap, 
          setUserProjectCompareMap,
          userProjectFavorites,
          userProjectCompares,
          clearAllFavorites,
          handleGoToLogin,
          clearAllCompares,
          toggleCommentInput,
          showCommentInput, 
          setShowCommentInput,
          projectTypeKeyMap,
          projectTypes,
          itemOptionKeyMap,
          propertyOptionKeyMap,
          statusKeyMap,
          handleRegisterationClick,
          anchorRegister,
          setAnchorRegister,
          handleAccountClose,
          roleKeyMap,
          canSeeAdminRoles,
          anchorEl,
          setAnchorEl,
          goToRegister,
          goToLogin,
          logoutUser,
          itemImage,
          setItemImage,
          itemImagePreview,
          setItemImagePreview,
          floorPlanImageState,
          setFloorPlanImageState,
          floorPlanPreview,
          sceneXmlPath, 
          setSceneXmlPath,
          setFloorPlanPreview,
          floorPlanPreviews,
          setFloorPlanPreviews,
          floorPlanPreviewsProperty,
          setFloorPlanPreviewsProperty,
          itemFloorPlanPropertyImage, 
          setItemFloorPlanPropertyImage,
          itemFloorPlanProjectImage, 
          setItemFloorPlanProjectImage,
          itemSlideImages,
          setItemSlideImages,
          itemThreeDImages, 
          setItemThreeDImages,
          imagePreviews,
          setImagePreviews,
          threeDImagePreviews, 
          setThreeDImagePreviews,
          itemVideo,
          setItemVideo,
          videoPreview,
          setVideoPreview,
          documentFile,
          setDocumentFile,
          documentPreview,
          setDocumentPreview,
          setNumState,
          optionState,
          setOptionState,
          togglePropertyOption,
          itemStatus,
          amenities,
          sortOptions,
          showMiniChat,
          setShowMiniChat,
          showChatBot, 
          setShowChatBot,
          editMiniChat,
          setEditMiniChat,
          activeUser, 
          setActiveUser,
          showUserChat,
          setShowUserChat,
          onlineUsers, 
          setOnlineUsers,
          itemMediaPreview, 
          setItemMediaPreview,
          itemVideoPreview, 
          setItemVideoPreview,
          itemMedia, 
          setItemMedia,
          showCompareIcon,
          chatBotMessages, 
          setChatBotMessages,
          Background,
          setBackground,
          startChatBot, 
          setStartChatBot,
          }}
      >
      {children}
    </Context.Provider>
  );
};