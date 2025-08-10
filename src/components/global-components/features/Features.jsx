import React, { useContext } from "react";
import { Context } from "../../../context/Context";
import FeatureItem from "../feature-item/FeatureItem";
import Row from "react-bootstrap/Row";

export const Features = ({
  item
}) => {
    // Context for favorite and compare carts
    const { t, isLTR, colors } = useContext(Context);
    // console.log(item?.features)
    
  return (
    <div className="p-6 mb-3 w-full mx-auto" id="features"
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
        {t("dashboard.features")}
        </p>
          <Row className="item-font p-2 w-full">
            {item?.features.map((feature, index) => <FeatureItem key={index} feature={feature} t={t} /> )}
          </Row>
    </div>
  )
}
