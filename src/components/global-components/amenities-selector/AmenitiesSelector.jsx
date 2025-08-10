import { Box } from '@mui/material';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';


const AmenitiesSelector = () => {
    // State to manage selected amenities
    const [selectedAmenities, setSelectedAmenities] = useState([]);
    // translation
    const { t } = useTranslation();

  const amenitiesList = [
    { id: 'pool', label: t("contact.pool") },
    { id: 'gym', label: t("contact.gym") },
    { id: 'parking', label: t("contact.parking") },
    { id: 'wifi', label: t("contact.WiFi") },
    { id: 'garden', label: t("contact.garden") },
    { id: 'laundry', label: t("contact.laundry") },
    { id: 'elevator', label: t("contact.elevator") },
    { id: 'petFriendly', label: t("contact.petFriendly") },];

  const handleChange = (event) => {
    const value = event.target.value;
    setSelectedAmenities(prevSelected => 
      prevSelected.includes(value) 
        ? prevSelected.filter(amenity => amenity !== value) 
        : [...prevSelected, value]
    );
  };

  return (
    <Box className="amenities-selector w-full flex flex-col items-start mt-3">
      <h3 className='mb-3'>{t("contact.amenitiesRequired")}</h3>
      {amenitiesList.map(amenity => (
        <Box className="w-full flex flex-row justify-around items-start" key={amenity.id}>
            <label htmlFor={amenity.id}>{amenity.label}</label>
            <input
                className='w-4 h-4'
                name="amenities"
                type="checkbox"
                id={amenity.id}
                value={amenity.id}
                checked={selectedAmenities.includes(amenity.id)}
                onChange={handleChange}
            />
        </Box>
      ))}
    </Box>
  );
};

export default AmenitiesSelector;
