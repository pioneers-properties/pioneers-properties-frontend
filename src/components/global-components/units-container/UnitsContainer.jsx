
import React, { useContext } from "react";
import { Context } from "../../../context/Context";
import UnitsAccordion from "../units-accordion/UnitsAccordion";


const UnitsContainer = ({ item }) => {
  // Context for favorite and compare carts
  const {
      t,
      isLTR,
      colors
  } = useContext(Context);

  return (
    <div className="p-6 w-full" id="units"
      style={{ 
          direction: isLTR ? 'ltr' : 'rtl',
      }}
    >
      <p className="pb-2 w-full flex justify-start items-center"
        style={{
          fontSize: "19px",
          borderBottom: `1px solid ${colors.grey[400]}`,
        }}
      >
        {t("dashboard.units")}
      </p>
      <UnitsAccordion item={item} />
    </div>
  );
};

export default UnitsContainer;