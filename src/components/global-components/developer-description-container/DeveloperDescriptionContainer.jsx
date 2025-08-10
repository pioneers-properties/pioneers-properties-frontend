import React, { useContext, useState } from 'react';
import { Context } from '../../../context/Context';
import { Box } from '@mui/material';
import DOMPurify from 'dompurify';

const DeveloperDescriptionContainer = ({ item }) => {
  const { colors, t, isLTR, shortenText } = useContext(Context);
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <Box
      className="rounded-xl p-4 sm:p-6 mx-auto shadow-sm flex flex-col md:flex-row gap-6"
      style={{ direction: isLTR ? 'ltr' : 'rtl', width: '90%', border: `1px solid ${colors.grey[500]}` }}
    >
      {/* Left Column */}
      <Box className="w-full md:w-1/2 flex flex-col gap-4">
        <h2 className="text-xl md:text-2xl font-semibold">
          {t("dashboard.itemDescription")}
        </h2>

        {item.description && (
          <div
            className="p-2 text-sm md:text-base leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(
                isExpanded ? item.description : shortenText(item.description, 100)
              ),
            }}
          />
        )}

        {item.description?.length > 100 && (
          <button
            onClick={toggleExpand}
            className="btnY"
          >
            {isExpanded ? `↑ ${t('dashboard.readLess')}` : `↓ ${t('dashboard.readMore')}`}
          </button>
        )}
      </Box>

      {/* Right Column */}
      <Box className="w-full md:w-1/2 flex flex-col justify-center items-center gap-4">
        {item?.image?.filePath && (
          <img
            src={item.image.filePath}
            alt={item.image.fileName}
            className="object-cover rounded-lg hover:scale-105 transition-transform duration-200"
          />
        )}
      </Box>
    </Box>
  );
};

export default DeveloperDescriptionContainer;
