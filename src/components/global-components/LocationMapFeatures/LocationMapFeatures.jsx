import React, { useContext, useState } from 'react';
import { Context } from '../../../context/Context';
import { Box } from '@mui/material';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import DOMPurify from 'dompurify';

const LocationMapFeatures = ({ item, colors }) => {
  const { t, isLTR, shortenText } = useContext(Context);
  const [isExpanded, setIsExpanded] = useState(false);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: 'AIzaSyC9LsIDHeG8bwB8yyLzoj18tFAACc8jRxU',
  });

  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  const mapContainerStyle = {
    width: '100%',
    height: '400px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  };

  const defaultCenter = {
    lat: 37.7749, // Default latitude (example: San Francisco)
    lng: -122.4194, // Default longitude
  };

  const parseCoordinates = (link) => {
    const match = link.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (match) {
      return { lat: parseFloat(match[1]), lng: parseFloat(match[2]) };
    }
    return defaultCenter;
  };

  return (
    <Box
      className="border rounded-xl p-4 sm:p-6 mx-auto shadow-sm flex flex-col gap-6 mt-2"
      style={{ direction: isLTR ? 'ltr' : 'rtl', width: '90%' }}
    >
      {item?.liveDemo && item.liveDemo.includes('google.com/maps') ? (
        <div className="mt-4 w-full">
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={parseCoordinates(item.liveDemo)}
              zoom={15}
            >
              <Marker position={parseCoordinates(item.liveDemo)} />
            </GoogleMap>
          ) : (
            <Box
              className="snap-start shrink-0 w-full rounded-xl overflow-hidden cursor-pointer border animate-pulse"
            >
              <Box
                className="w-full h-[280px] object-cover animate-pulse"
                style={{ borderRadius: '8px', background: colors.primary[100] }}
              ></Box>
            </Box>
          )}
        </div>
      ) : (
        <div className="mt-4 w-full text-center text-gray-500">
          {t('dashboard.noMapAvailable')}
        </div>
      )}

      {/* Right Column Video Content */}
      {item.locationFeatures && (
        <Box className="w-full flex flex-col gap-4">
          <h2 className="text-xl md:text-2xl font-semibold">
            {t('dashboard.locationFeatures')}
          </h2>
          <div id="location-features">
            {item.locationFeatures && (
              <div
                className="p-2 text-sm md:text-base leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(
                    isExpanded
                      ? item.locationFeatures
                      : shortenText(item.locationFeatures, 200)
                  ),
                }}
              />
            )}
          </div>

          {item.locationFeatures?.length > 200 && (
            <button onClick={toggleExpand} className="btnY">
              {isExpanded
                ? `↑ ${t('dashboard.readLess')}`
                : `↓ ${t('dashboard.readMore')}`}
            </button>
          )}
        </Box>
      )}
    </Box>
  );
};

export default LocationMapFeatures;