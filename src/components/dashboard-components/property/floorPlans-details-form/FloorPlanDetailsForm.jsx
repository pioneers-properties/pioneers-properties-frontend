import React from 'react';
import { Box } from '@mui/material';
import Card from '../../../global-components/card/Card';
import { Context } from '../../../../context/Context';

/**
 * A reusable form for the details of a single floorPlan type.
 * It expects its event handlers to be passed in as props.
 */
const FloorPlanDetailsForm = ({
  floorPlan,
  floorPlanTypeLabel,
  floorPlanPreviewsProperty,
  index,
  handleFloorPlansChange,
  handleFloorPlanFileChange,
  colors
}) => {
  const { t } = React.useContext(Context);
  // If for some reason the floorPlan data doesn't exist, render nothing.
  if (!floorPlan) {
    return null;
  }

  const inputStyles = {
    backgroundColor: colors.grey[900],
    color: colors.grey[500],
  };

  return (
    <Card cardClass={"group w-full mt-4 p-4 border-t-2"} style={{ borderColor: colors.primary[400] }}>
      <h3 className="text-lg font-semibold mb-4 pb-2 border-b" style={{ color: colors.grey[100], borderColor: colors.grey[700] }}>
        {floorPlanTypeLabel} {t("dashboard.details")}
      </h3>

      {/* Grid container for number inputs */}
      <Box className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          type="text"
          placeholder={t('dashboard.size')}
          name="size"
          value={floorPlan.size || ''}
          onChange={(e) => handleFloorPlansChange(index, e)}
          style={inputStyles}
          className="form-input"
        />
      </Box>
      { /* Price input */}
      <Box className="mt-4">
        <input
          type="text"
          placeholder={t('dashboard.itemPrice')}
          name="price"
          value={floorPlan.price || ''}
          onChange={(e) => handleFloorPlansChange(index, e)}
          style={inputStyles}
          className="form-input"
        />
      </Box>

      {/* --- Floor Plan Section --- */}
      <div className="mt-4 text-center">

        {/* Floor Plan Image */}
        <Card cardClass={"group text-center w-full mt-2"}>
          {floorPlanPreviewsProperty ? (
            <div className="image-preview">
              <img src={floorPlanPreviewsProperty} alt="Floor Plan" />
            </div>
          ) : (
            <p>{t("noImg")}</p>
          )}
          <label htmlFor={`floorPlan_${index}`} className="mr-2 cursor-pointer">{t("dashboard.floorPlanImage")}</label>
          <code>{t("dashboard.supportedFormats")}</code>
          <input
            id={`floorPlan_${index}`}
            type="file"
            name={`floorPlan_${index}`}
            accept="image/*"
            onChange={(e) => handleFloorPlanFileChange(index, e)}
            className="mt-2 text-sm"
          />
        </Card>
      </div>
    </Card>
  );
};

// Memoize for performance
export default React.memo(FloorPlanDetailsForm);