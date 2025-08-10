import React from 'react';
import { Box } from '@mui/material';
import Card from '../../../global-components/card/Card';

/**
 * A reusable form for the details of a single unit type.
 * It expects its event handlers to be passed in as props.
 */
const UnitDetailsForm = ({
  unit,
  unitTypeLabel,
  floorPlanPreviews,
  index,
  onUnitInputChange,
  onUnitFileChange,
  t,
  colors
}) => {
  // If for some reason the unit data doesn't exist, render nothing.
  if (!unit) {
    return null;
  }

  const inputStyles = {
    backgroundColor: colors.grey[900],
    color: colors.grey[500],
  };

  return (
    <Card cardClass={"group w-full mt-4 p-4 border-t-2"} style={{ borderColor: colors.primary[400] }}>
      <h3 className="text-lg font-semibold mb-4 pb-2 border-b" style={{ color: colors.grey[100], borderColor: colors.grey[700] }}>
        {unitTypeLabel} {t("dashboard.details")}
      </h3>

      {/* Grid container for number inputs */}
      <Box className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Beds, Baths, Cars inputs... */}
        <input
          type="number"
          placeholder={t('dashboard.beds')}
          name="beds"
          value={unit.beds || ''}
          onChange={(e) => onUnitInputChange(index, e)}
          min="0"
          style={inputStyles}
          className="form-input"
        />
        <input
          type="number"
          placeholder={t('dashboard.baths')}
          name="baths"
          value={unit.baths || ''}
          onChange={(e) => onUnitInputChange(index, e)}
          min="0"
          style={inputStyles}
          className="form-input"
        />
        <input
          type="number"
          placeholder={t('dashboard.cars')}
          name="cars"
          value={unit.cars || ''}
          onChange={(e) => onUnitInputChange(index, e)}
          min="0"
          style={inputStyles}
          className="form-input"
        />
        <input
          type="text"
          placeholder={t('dashboard.size')}
          name="size"
          value={unit.size || ''}
          onChange={(e) => onUnitInputChange(index, e)}
          style={inputStyles}
          className="form-input"
        />
      </Box>

      {/* --- Floor Plan Section --- */}
      <div className="mt-4 text-center">

        {/* Floor Plan Image */}
        <Card cardClass={"group text-center w-full mt-2"}>
          {floorPlanPreviews ? (
            <div className="image-preview">
              <img src={floorPlanPreviews} alt="Floor Plan" />
            </div>
          ) : (
            <p>{t("noImg")}</p>
          )}
          <label htmlFor={`unitFloorPlan_${index}`} className="mr-2 cursor-pointer">{t("dashboard.floorPlanImage")}</label>
          <code>{t("dashboard.supportedFormats")}</code>
          <input
            id={`unitFloorPlan_${index}`}
            type="file"
            name={`unitFloorPlan_${index}`}
            accept="image/*"
            onChange={(e) => onUnitFileChange(index, e)}
            className="mt-2 text-sm"
          />
        </Card>
      </div>
    </Card>
  );
};

// Memoize for performance
export default React.memo(UnitDetailsForm);