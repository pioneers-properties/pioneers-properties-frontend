import React, { useContext } from 'react';
import { Box } from '@mui/material';
import { MdOutlineBed } from "react-icons/md";
import { FaShower } from "react-icons/fa";
import { IoCarSportOutline } from "react-icons/io5";
import { TfiRulerAlt2 } from "react-icons/tfi";
import DOMPurify from "dompurify";
import { Context } from '../../../context/Context';

const Amenities = ({
  beds,
  baths,
  cars,
  size,
  area, // Added area
  bathrooms, // Added bathrooms
  bedrooms, // Added bedrooms
  item,
}) => {
  const { shortenText } = useContext(Context);

  // Helper to get min and max from units for a given key
  const getMinMax = (units, key) => {
    if (!units || units.length === 0) return [0, 0];
    const values = units.map(u => Number(u[key]) || 0).filter(v => v > 0);
    if (values.length === 0) return [0, 0];
    return [Math.min(...values), Math.max(...values)];
  };

  // For size, since it's a string, you might want to just show the first and last size strings
  const getSizeRange = (units) => {
    if (!units || units.length === 0) return ['', ''];
    const sizes = units
      .map(u => u.size)
      .filter(s => s && s.trim() !== '');
    if (sizes.length === 0) return ['', ''];
    return [sizes[0], sizes[sizes.length - 1]];
  };

  // Calculate min/max for beds, baths, cars
  const [minBeds, maxBeds] = getMinMax(item?.units, 'beds');
  const [minBaths, maxBaths] = getMinMax(item?.units, 'baths');
  const [minCars, maxCars] = getMinMax(item?.units, 'cars');
  const [firstSize, lastSize] = getSizeRange(item?.units);

  // Helper to format range display
  const formatRange = (min, max) => (min === max ? `${min}` : `${min} - ${max}`);

  return (
    <Box className="amenities flex flex-row items-center justify-around py-2 w-full">
      {/* Show overall beds, baths, cars, size, area, bathrooms, bedrooms if provided */}
      {beds > 0 && (
        <Box className="flex flex-row items-center">
          <MdOutlineBed />
          <span className="mx-1 text-gray-400">{beds}</span>
        </Box>
      )}
      {baths > 0 && (
        <Box className="flex flex-row items-center">
          <FaShower />
          <span className="mx-1 text-gray-400">{baths}</span>
        </Box>
      )}
      {cars > 0 && (
        <Box className="flex flex-row items-center">
          <IoCarSportOutline />
          <span className="mx-1 text-gray-400">{cars}</span>
        </Box>
      )}
      {size && size.trim() !== '' && (
        <Box className="flex flex-row items-center">
          <TfiRulerAlt2 />
          <span className="mx-1 text-gray-400">
            <div
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(shortenText(size, 50)),
              }}
            />
          </span>
        </Box>
      )}
      {area && (
        <Box className="flex flex-row items-center">
          <TfiRulerAlt2 />
          <span className="mx-1 text-gray-400">{area}</span>
        </Box>
      )}
      {bathrooms > 0 && (
        <Box className="flex flex-row items-center">
          <FaShower />
          <span className="mx-1 text-gray-400">{bathrooms}</span>
        </Box>
      )}
      {bedrooms > 0 && (
        <Box className="flex flex-row items-center">
          <MdOutlineBed />
          <span className="mx-1 text-gray-400">{bedrooms}</span>
        </Box>
      )}

      {/* Show ranges from units if available */}
      {item?.units && item.units.length > 0 && (
        <>
          {minBeds > 0 && (
            <Box className="flex flex-row items-center">
              <MdOutlineBed />
              <span className="mx-1 text-gray-400">{formatRange(minBeds, maxBeds)}</span>
            </Box>
          )}
          {minBaths > 0 && (
            <Box className="flex flex-row items-center">
              <FaShower />
              <span className="mx-1 text-gray-400">{formatRange(minBaths, maxBaths)}</span>
            </Box>
          )}
          {minCars > 0 && (
            <Box className="flex flex-row items-center">
              <IoCarSportOutline />
              <span className="mx-1 text-gray-400">{formatRange(minCars, maxCars)}</span>
            </Box>
          )}
          {firstSize && lastSize && (
            <Box className="flex flex-row items-center justify-around">
              <TfiRulerAlt2 />
              <span className="mx-1 text-gray-400 flex flex-row items-center justify-around">
                <div
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(shortenText(firstSize, 50)),
                  }}
                />
                {firstSize !== lastSize && <> - <div
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(shortenText(lastSize, 50)),
                  }}
                /></>}
              </span>
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default Amenities;
