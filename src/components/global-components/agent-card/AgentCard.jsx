import React, { useContext } from "react";
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";
import contactImage from "../../../assets/contact-option-weman.jpg";
import { Context } from "../../../context/Context";

const AgentCard = ({ item }) => {
  const { t, colors } = useContext(Context);
  return (
    <div
      className="rounded-md p-6 w-full max-w-sm mx-auto text-center"
      style={{
        backgroundColor: colors.grey[900],
        color: colors.grey[500],
        border: `1px solid var(--color-primary)`,
      }}
    >
      {/* Profile Image */}
      <div className="w-40 h-52 mx-auto mb-4 overflow-hidden rounded-md border">
        <img
          src={contactImage} // Replace with actual image
          alt={t("homeContainer.agentName")}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Name and Title */}
      <h3 className="text-customColor font-semibold text-sm tracking-widest mb-1">
        {t("homeContainer.agentName")}
      </h3>
      <p className="font-semibold mb-3">{t("homeContainer.agentTitle")}</p>

      {/* Description */}
      <div className="text-sm leading-relaxed mb-2">
        <p style={{ color: colors.grey[500] }}>
          {t("homeContainer.agentDescription")}
        </p>
      </div>

      {/* Social Links */}
      {/* <div className="flex justify-evenly items-center w-full mb-3">
        <a
          className="btnX"
          href="https://www.instagram.com/pioneers_properties/?fbclid=IwY2xjawLHMDdleHRuA2FlbQIxMQBicmlkETFZTjA5TXdxTEpGZmtNTTE1AR5wxdsrNKgiskKxsWidzV6lgjgy0skDET7LQ28TTh6CAQr9SfE-ilgO9t1o1A_aem_DGhYBGcs9USzGVU0XYREHg"
        >
          <FaInstagram />
        </a>
        <a className="btnX" href="https://www.facebook.com/Pioneers.Properties2024">
          <FaFacebookF />
        </a>
        <a className="btnX" href="https://x.com/Pioneers_Pro7">
          <FaTwitter />
        </a>
      </div> */}

      {/* Buttons */}
      <div className="flex justify-evenly w-full items-center">
        <button className="btnY">
          <a
            href="tel:+971585520503"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("homeContainer.call")}
          </a>
        </button>
        <button className="btn">
          <a
            href={`https://wa.me/+971585520503?text=Hello%20Pioneers%20Properties%2C%20I%20am%20interested%20in%20${item?.name}.`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("homeContainer.whatsApp")}
          </a>
        </button>
      </div>
    </div>
  );
};

export default AgentCard;
