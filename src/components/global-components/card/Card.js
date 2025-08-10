import React, { useContext } from "react";
import styles from "./Card.module.scss";
import { Context } from "../../../context/Context";

const Card = ({ children, cardClass }) => {
  // App Context
  const { colors } = useContext(Context);
  return <div className={`${styles.card} ${cardClass}`}
      style={{ 
          color: colors.grey[500]
        }}
  >{children}</div>;
};

export default Card;
