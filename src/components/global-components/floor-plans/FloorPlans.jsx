import React, { useContext, useState } from 'react';
import { Context } from '../../../context/Context';
import { MdClose } from 'react-icons/md';

const FloorPlans = ({
  item
}) => {
  // Context for translations
  const { t, isLTR } = useContext(Context);

  // State to control the number of visible floor plans
  const [showAll, setShowAll] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null); // State for modal image

  const visibleFloorPlans = showAll ? item?.floorPlans : item?.floorPlans.slice(0, 2);

  return (
    <div className="border rounded-xl p-4 sm:p-6 mx-auto shadow-sm flex flex-col justify-center items-center gap-6 m-2"
      style={{ direction: isLTR ? 'ltr' : 'rtl', width: '90%' }}>
      <h2 className="text-2xl font-semibold text-center mb-8">{t("itemDetails.floorPlans")}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 sm:gap-6 w-full mx-auto">
        {visibleFloorPlans.map((plan, index) => (
          <div key={index} className="flex flex-col items-center border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-300">
            <img 
              src={plan?.floorPlanImage?.filePath || ""} 
              alt={`${plan?.label?.fileName || "Unknown"} Floor Plan`} 
              className="w-full object-contain max-h-[300px] sm:max-h-[400px] md:max-h-[500px] mb-4 cursor-pointer"
              onClick={() => plan?.floorPlanImage?.filePath && setSelectedImage(plan.floorPlanImage.filePath)} // Open modal on click
            />
            <span className="text-lg font-semibold mb-2 text-center">{plan.label}</span>
            <div className='flex flex-row items-center justify-evenly w-full'>
              <span className="text-sm text-gray-400 mb-4 text-center">{t("dashboard.size")}: {plan.size}</span>
              <span className="text-sm text-gray-400 mb-4 text-center">{t("dashboard.itemPrice")}: {plan.price}</span>
            </div>
          </div>
        ))}
      </div>
      {item?.floorPlans.length > 2 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-4 px-4 py-2 btn"
        >
          {showAll ? t("homeContainer.showLess") : t("homeContainer.showMore")}
        </button>
      )}

      {/* Modal for displaying selected image */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative">
            <img 
              src={selectedImage} 
              alt="Selected Floor Plan" 
              className="max-w-full max-h-screen object-contain"
            />
          </div>
          <button
            onClick={() => setSelectedImage(null)} // Close modal
            className="absolute top-2 z-30 right-2 text-white text-2xl p-2 rounded-full bg-white/30 hover:bg-white/50"
          >
            <MdClose />
          </button>
        </div>
      )}
    </div>
  );
};

export default FloorPlans;
