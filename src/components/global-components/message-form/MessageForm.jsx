import React, { useContext } from "react";
import Card from "../card/Card";
import { Context } from "../../../context/Context";
import { RiFileUploadFill } from "react-icons/ri";
import { ImFileVideo } from "react-icons/im";
import { Box } from "@mui/material";
import { FaArrowLeftLong } from "react-icons/fa6";
import { IoMdSend } from "react-icons/io";
import { IoIosCloseCircleOutline } from "react-icons/io";

const MessageForm = ({
  message,
  handleInputChange,
  handleMediaChange,
  handleVideoChange,
  saveMessage,
  itemMediaPreview,
  setItemMediaPreview,
  itemVideoPreview,
  setItemVideoPreview
}) => {
  // App Context
  const { t, i18n, colors, editMiniChat, setEditMiniChat } = useContext(Context);

  return (
    <>
      {
        editMiniChat && (
          <FaArrowLeftLong
            style={{
              transform: i18n.language === 'en' ? "rotate(0deg)" : "rotate(180deg)", // Adjust rotation based on language
              cursor: "pointer"
            }} 
            fontSize="18" 
            onClick={() => {
              setEditMiniChat(false);
            }}
          />
        )
      }
      <form className="w-full" onSubmit={saveMessage}>
        {/* message Media */}
        <Card cardClass={"group text-center w-full mt-2"}>
          {(itemMediaPreview || itemVideoPreview ) && (
            <div className="flex flex-col items-start">
              <div
                onClick={() => {
                  setItemMediaPreview(null);
                  setItemVideoPreview(null);
                }}
              >
                <IoIosCloseCircleOutline 
                  style={{
                    margin: "2px", 
                    cursor: "pointer"
                  }} 
                  fontSize="18" 
                />
              </div>
              <div className="flex flex-row items-center justify-around">
                {itemVideoPreview ? (
                  <video src={itemVideoPreview} controls style={{ width: '100px' }} />
                ) : (
                  null
                )}
                {itemMediaPreview ? (
                  <img src={itemMediaPreview} style={{ width: '50px' }} alt="message" />
                ) : (
                  null
                )}
              </div>
            </div>
          )}
          <Box className="flex flex-row items-center justify-around">
            <Box className="relative w-11/12 flex flex-row items-center justify-center">
              {/* text */}
              <input
                className="flex-1 rounded-full"
                type="text"
                placeholder={t("dashboard.enterMessage")}
                name="text"
                value={message?.text || ""}
                onChange={handleInputChange}
                style={{ 
                  backgroundColor: colors.grey[900],
                  color: colors.grey[500]
                }}
              />
              <Box className="flex flex-row items-center justify-around absolute"
                style={{
                  right: i18n.language === 'en' ? "8px" : "",
                  left: i18n.language === 'ar' ? "8px" : "",
                }}
              >
                <input className="hidden" id="upload-message-media" type="file" name="media" onChange={handleMediaChange} />
                <label 
                  htmlFor="upload-message-media" 
                  className="cursor-pointer"
                >
                  <RiFileUploadFill />
                </label>
                <input className="hidden" id="upload-message-video" type="file" name="media" onChange={handleVideoChange} />
                <label 
                  htmlFor="upload-message-video" 
                  className="cursor-pointer"
                >
                  <ImFileVideo />
                </label>
              </Box>
            </Box>
            {/* Save Button */}
            <button
              type="submit" 
              className="btn"
              style={{
                transform: i18n.language === 'en' ? "rotate(0deg)" : "rotate(180deg)",
              }}
            >
              <IoMdSend />
            </button>
          </Box>
        </Card>
      </form>
    </>
  );
};

export default MessageForm;
