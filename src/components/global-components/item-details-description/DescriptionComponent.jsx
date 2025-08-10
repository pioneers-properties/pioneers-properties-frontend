
import React, { useContext } from "react";
import { DescriptionContent } from '../description-content/DescriptionContent';
import { Context } from "../../../context/Context";


const DescriptionComponent = ({ item, colors }) => {
  // Context for favorite and compare carts
  const {
      t,
      i18n,
  } = useContext(Context);

  return (
    <div className="p-6 w-full mx-auto" id="description"
      style={{ 
          direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
      }}
    >
      <p className="pb-6 w-full flex justify-start items-center"
        style={{
          fontSize: "19px",
          borderBottom: `1px solid ${colors.grey[400]}`,
        }}
      >
        {t("dashboard.description")}
      </p>
      <DescriptionContent item={item} />
    </div>
  );
};

export default DescriptionComponent;