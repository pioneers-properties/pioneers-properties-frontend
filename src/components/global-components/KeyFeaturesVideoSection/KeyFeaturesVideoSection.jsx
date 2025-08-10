import React, { useContext, useState } from 'react';
import { Context } from '../../../context/Context';
import { Box } from '@mui/material';
import DOMPurify from 'dompurify';
import { DetailsVideoSection } from '../DetailsVideoSection/DetailsVideoSection';

const KeyFeaturesVideoSection = ({ item }) => {
  const { t, isLTR, shortenText } = useContext(Context);
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <Box
      className="border rounded-xl p-4 sm:p-6 mx-auto shadow-sm flex flex-col gap-6 mb-2"
      style={{ direction: isLTR ? 'ltr' : 'rtl', width: '90%' }}
    >
      {/* Left Column */}
      <DetailsVideoSection item={item} />

      {/* Right Column Video Content */}
      {
        item.keyFeatures &&
        <div className="w-full flex flex-col gap-4" id='keyFeatures'>
          <h2 className="text-xl md:text-2xl font-semibold">
            {t("dashboard.keyFeatures")}
          </h2>

          {item.keyFeatures && (
            <div
              className="p-2 w-full text-sm md:text-base leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(
                  isExpanded ? item.keyFeatures : shortenText(item.keyFeatures, 200)
                ),
              }}
            />
          )}

          {item.keyFeatures?.length > 200 && (
            <button
              onClick={toggleExpand}
              className="btnY"
            >
              {isExpanded ? `↑ ${t('dashboard.readLess')}` : `↓ ${t('dashboard.readMore')}`}
            </button>
          )}
        </div>
      }
    </Box>
  );
};

export default KeyFeaturesVideoSection;
