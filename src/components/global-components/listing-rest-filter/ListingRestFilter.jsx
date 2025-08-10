import React, { useContext, useState, useEffect } from "react";
import { Context } from "../../../context/Context";
import { Box, Slider, Typography } from "@mui/material";
import ItemTypeFilter from "../filtering-components/ItemTypeFilter";
import StatusFilter from "../filtering-components/StatusFilter";
import { IoCloseCircleOutline } from "react-icons/io5";
import DeveloperNameFilter from "../filtering-components/DeveloperNameFilter";

const priceParser = (value) => {
    if (value == null || value === '') return 0;
    if (typeof value === 'number') return value;

    let numericValue = String(value).toLowerCase().trim();
    numericValue = numericValue.replace(',', '.');

    let multiplier = 1;
    if (numericValue.endsWith('m')) {
        multiplier = 1000000;
        numericValue = numericValue.slice(0, -1);
    } else if (numericValue.endsWith('k')) {
        multiplier = 1000;
        numericValue = numericValue.slice(0, -1);
    } else if (numericValue.includes('million')) {
        multiplier = 1000000;
        numericValue = numericValue.replace(/million/g, '').trim();
    } else if (numericValue.includes('thousand') || numericValue.includes('thauosand')) {
        multiplier = 1000;
        numericValue = numericValue.replace(/thousand|thauosand/g, '').trim();
    }

    numericValue = numericValue.replace(/[^0-9.]/g, '');
    const parsed = parseFloat(numericValue);
    return isNaN(parsed) ? 0 : parsed * multiplier;
};

const ListingRestFilter = ({
    onApplyFilters,
    setShowFilter,
    itemOrderState,
    toggleTab,
    open,
    showMore,
    hideMore,
    hideOptionMore,
    items,
    rotate,
    optionContent,
    toggleTabForAll,
    toggleStatus,
    statusOrderState,
    toggleStatusForAll,
    statusOpen,
    showStatusMore,
    hideStatusMore,
    statusRotate,
    typeTitle,
    statusTitle,
    toggleDeveloperOption,
    developerOrderState,
    toggleDeveloperForAll,
    developerOpen,
    showDeveloperMore,
    hideDeveloperMore,
    developerRotate,
    optionTitle,
}) => {
    const { t, isLTR, colors, amenities, sortOptions } = useContext(Context);

    const MIN_PRICE = 0;
    const MAX_PRICE = 5000000;

    const initialFilters = {
        minPrice: "", maxPrice: "", minBeds: "", minBaths: "", minSize: "",
        maxSize: "", features: [], hasShow: false, isFeatured: false,
        isOffPlan: false, sort: "",
    };
    const [filters, setFilters] = useState(initialFilters);
    const [minPriceInput, setMinPriceInput] = useState("");
    const [maxPriceInput, setMaxPriceInput] = useState("");

    useEffect(() => {
        setMinPriceInput(filters.minPrice);
        setMaxPriceInput(filters.maxPrice);
    }, [filters.minPrice, filters.maxPrice]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === "checkbox" && name === "features") {
            setFilters((prev) => ({
                ...prev,
                features: prev.features.includes(value)
                    ? prev.features.filter((f) => f !== value)
                    : [...prev.features, value],
            }));
        } else if (type === "checkbox") {
            setFilters((prev) => ({ ...prev, [name]: checked }));
        } else {
            setFilters((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handlePriceChange = (event, newValue) => {
        setFilters((prev) => ({
            ...prev,
            minPrice: newValue[0],
            maxPrice: newValue[1],
        }));
        setMinPriceInput(newValue[0]);
        setMaxPriceInput(newValue[1]);
    };

    const handlePriceInputBlur = (e) => {
        const { name, value } = e.target;
        const numericValue = priceParser(value);
        setFilters((prev) => ({ ...prev, [name]: numericValue }));
    };

    const formatPrice = (value) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency', currency: 'AED', notation: 'compact',
            compactDisplay: 'short', minimumFractionDigits: 0, maximumFractionDigits: 1,
        }).format(value);
    };

    const handleSubmit = () => {
        if (onApplyFilters) onApplyFilters(filters);
        setShowFilter(false);
        hideMore();
        hideStatusMore();
        hideDeveloperMore();
        hideOptionMore();
    };

    const handleReset = () => {
        setFilters(initialFilters);
        setMinPriceInput("");
        setMaxPriceInput("");
        if (onApplyFilters) onApplyFilters(initialFilters);
    };

    const handleClose = () => {
        setShowFilter(false);
        hideMore();
        hideStatusMore();
        hideDeveloperMore();
        hideOptionMore();
    }

    const isFilterActive = () => JSON.stringify(filters) !== JSON.stringify(initialFilters);

    return (
        <div className="filtering-container shadow-md rounded-md p-2 flex flex-col fixed"
            style={{ background: colors.grey[900], border: "1px solid var(--color-primary)", direction: !isLTR ? 'rtl' : 'ltr', overflowY: 'auto', height: "80vh", width: '100%', maxWidth: '700px', top: "80px", zIndex: 10 }}>

            <div className="flex justify-end items-center cursor-pointer p-2 w-full">
                <IoCloseCircleOutline fontSize="21" onClick={handleClose} />
            </div>

            <div className="flex flex-row justify-around items-center w-full">
                <ItemTypeFilter {...{ toggleTabForAll, itemOrderState, toggleTab, open, showMore, hideMore, items, rotate, typeTitle }} />
                {optionContent}
                <StatusFilter {...{ toggleStatus, itemOrderState: statusOrderState, toggleStatusForAll, open: statusOpen, showMore: showStatusMore, hideMore: hideStatusMore, items, rotate: statusRotate, statusTitle }} />
                <DeveloperNameFilter {...{ toggleDeveloperOption, developerOrderState: developerOrderState, toggleDeveloperForAll, open: developerOpen, showMore: showDeveloperMore, hideMore: hideDeveloperMore, items, rotate: developerRotate, optionTitle }} />
            </div>

            <Box className="w-full p-2 my-2">
                <Typography gutterBottom sx={{ color: colors.grey[300], fontWeight: 'bold' }}>{t("priceRange")}</Typography>
                <div className="flex flex-row justify-between w-full mb-2">
                    <input className="border rounded px-2 py-1 w-full m-1" type="text" name="minPrice" placeholder={t("minPrice")} value={minPriceInput} onChange={(e) => setMinPriceInput(e.target.value)} onBlur={handlePriceInputBlur} style={{ backgroundColor: colors.grey[900], color: colors.grey[500] }} />
                    <input className="border rounded px-2 py-1 w-full m-1" type="text" name="maxPrice" placeholder={t("maxPrice")} value={maxPriceInput} onChange={(e) => setMaxPriceInput(e.target.value)} onBlur={handlePriceInputBlur} style={{ backgroundColor: colors.grey[900], color: colors.grey[500] }} />
                </div>
                <Slider min={MIN_PRICE} max={MAX_PRICE} value={[Number(filters.minPrice) || MIN_PRICE, Number(filters.maxPrice) || MAX_PRICE]} onChange={handlePriceChange} valueLabelDisplay="auto" getAriaValueText={formatPrice} valueLabelFormat={(val) => val.toLocaleString('en-US')} sx={{ color: 'var(--color-primary)' }} />
                <Box className="flex justify-between w-full" sx={{ color: colors.grey[500] }}>
                    <Typography variant="body2">{formatPrice(filters.minPrice || MIN_PRICE)}</Typography>
                    <Typography variant="body2">{formatPrice(filters.maxPrice || MAX_PRICE)}</Typography>
                </Box>
            </Box>

            <div className="flex flex-row justify-between w-full">
                <input className="border rounded px-2 py-1 w-full m-1" type="number" name="minBeds" placeholder={t("minBeds")} value={filters.minBeds} onChange={handleChange} min={0} style={{ backgroundColor: colors.grey[900], color: colors.grey[500] }} />
                <input className="border rounded px-2 py-1 w-full m-1" type="number" name="minBaths" placeholder={t("minBaths")} value={filters.minBaths} onChange={handleChange} min={0} style={{ backgroundColor: colors.grey[900], color: colors.grey[500] }} />
            </div>

            <div className="flex flex-row justify-between w-full">
                <input className="border rounded px-2 py-1 w-full m-1" type="number" name="minSize" placeholder={t("minSqFt")} value={filters.minSize} onChange={handleChange} min={0} style={{ backgroundColor: colors.grey[900], color: colors.grey[500] }} />
                <input className="border rounded px-2 py-1 w-full m-1" type="number" name="maxSize" placeholder={t("maxSqFt")} value={filters.maxSize} onChange={handleChange} min={0} style={{ backgroundColor: colors.grey[900], color: colors.grey[500] }} />
            </div>

            <Box className="w-full flex flex-col mt-2">
                <label className="font-semibold mb-1">{t("dashboard.features")}:</label>
                <Box className="flex flex-wrap items-center gap-2 w-full">
                    {amenities.map((feature) => (
                        <label htmlFor={`feature-${feature.value}`} key={feature.value} className="cursor-pointer flex items-center mr-4 mb-1 w-max">
                            <input id={`feature-${feature.value}`} type="checkbox" name="features" value={feature.value} checked={filters.features.includes(feature.value)} onChange={handleChange} className="mr-1" />
                            {feature.label}
                        </label>
                    ))}
                </Box>
            </Box>

            <Box className="w-full flex flex-wrap mt-2">
                <div className="flex items-center mr-4 mb-1">
                    <input id="hasShow" className="w-4 h-4" type="checkbox" name="hasShow" checked={filters.hasShow} onChange={handleChange} />
                    <label htmlFor="hasShow" className="cursor-pointer mx-1">{t("dashboard.hasShowing")}</label>
                </div>
                <div className="flex items-center mr-4 mb-1">
                    <input id="isFeatured" className="w-4 h-4" type="checkbox" name="isFeatured" checked={filters.isFeatured} onChange={handleChange} />
                    <label htmlFor="isFeatured" className="cursor-pointer mx-1">{t("dashboard.isFeatured")}</label>
                </div>
                <div className="flex items-center mb-1">
                    <input id="isOffPlan" className="w-4 h-4" type="checkbox" name="isOffPlan" checked={filters.isOffPlan} onChange={handleChange} />
                    <label htmlFor="isOffPlan" className="cursor-pointer mx-1">{t("dashboard.isOffPlan")}</label>
                </div>
            </Box>

            <div className="flex flex-col md:flex-row gap-4 w-full items-center mt-2">
                <select className="border rounded px-2 py-1 w-full" name="sort" value={filters.sort} onChange={handleChange} style={{ backgroundColor: colors.grey[900], color: colors.grey[500] }}>
                    <option value="">{t("sortBy")}</option>
                    {sortOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
                <Box className="flex flex-col items-center justify-center w-full md:w-auto">
                    <button type="button" onClick={handleSubmit} style={{ backgroundColor: "var(--color-primary)", color: colors.grey[500] }} className="px-6 py-2 rounded hover:bg-primary-dark transition w-full">{t("applyFilters")}</button>
                    {isFilterActive() && (
                        <button type="button" onClick={handleReset} className="px-6 py-2 rounded hover:bg-gray-600 transition w-full" style={{ color: colors.grey[500], backgroundColor: colors.primary[300], marginTop: "0.5rem" }}>{t("resetFilters")}</button>
                    )}
                </Box>
            </div>
        </div>
    );
};

export default ListingRestFilter;
