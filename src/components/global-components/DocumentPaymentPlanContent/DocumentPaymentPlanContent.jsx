import React, { useContext, useState } from 'react';
import { Context } from '../../../context/Context';
import { Box } from '@mui/material';
import { IoMdDocument } from 'react-icons/io';
import DOMPurify from 'dompurify';
import PaymentPlanItems from '../payment-plan-items/PaymentPlanItems';

const DocumentPaymentPlanContent = ({ item }) => {
  const { joinState, t, isLTR, shortenText, goToRegister } = useContext(Context);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleDownloadClick = (e) => {
    e.preventDefault();
    if (!joinState) {
      window.open(item?.document?.filePath, '_blank');
    } else {
      goToRegister();
    }
  };

  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <Box
      className="border rounded-xl p-4 sm:p-6 mx-auto shadow-sm flex flex-col gap-6"
      style={{ direction: isLTR ? 'ltr' : 'rtl', width: '90%' }}
    >
      {/* Left Column */}
      {
        item.paymentPlan &&
        <Box className="w-full flex flex-col gap-4">
          <h2 className="text-xl md:text-2xl font-semibold">
            {t("dashboard.paymentPlan")}
          </h2>
          <div id='paymentPlan'>
            {item.paymentPlan && (
              <div
                className="p-2 w-full text-sm md:text-base leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(
                    isExpanded ? item.paymentPlan : shortenText(item.paymentPlan, 200)
                  ),
                }}
              />
            )}
          </div>

          {item.paymentPlan?.length > 200 && (
            <button
              onClick={toggleExpand}
              className="btnY"
            >
              {isExpanded ? `↑ ${t('dashboard.readLess')}` : `↓ ${t('dashboard.readMore')}`}
            </button>
          )}
        </Box>
      }

      {/* Right Column */}
      <Box className="w-full flex flex-col justify-center items-center gap-4">
        {
          item.downPayment || item.duringConstruction || item.onHandover ? (
            <PaymentPlanItems item={item} />
          ) : (
            null
          )
          }

        <a
          onClick={handleDownloadClick}
          href={item?.document?.filePath}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full"
        >
          <button className="btnX w-full flex justify-center items-center gap-2">
            <IoMdDocument />
            {t('dashboard.downloadDocument')}
          </button>
        </a>
      </Box>
    </Box>
  );
};

export default DocumentPaymentPlanContent;
