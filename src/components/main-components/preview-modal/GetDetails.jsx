import { Tooltip } from '@mui/material';
import React from 'react';
import { Link } from 'react-router-dom';

const GetDetails = ({
  id,
  t,
  item,
  itemPath
}) => {

  // Only use itemId, no source
  const itemId = item?.id || item?._id || id || item?.property_id || null; // Added fallback for property_id

  return (
    <Tooltip title={t("homeContainer.viewDetails")} arrow placement="top">
      {/* ✅ Fixed Link with id only */}
        {itemId && (
          <Link 
            to={`/${itemPath}/${itemId}`} 
            className="listings-item-contact rounded"
          >
            {t("homeContainer.viewDetails")}
          </Link>
        )}
    </Tooltip>
  );
};

export default GetDetails;
