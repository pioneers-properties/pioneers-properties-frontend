import React, { useContext } from 'react';
import { Box, Tooltip } from '@mui/material';
import { IconComponent } from '../header/IconComponent';
import { SiChatbot } from "react-icons/si";
import { IoClose } from "react-icons/io5";
import { motion } from "framer-motion";
import { Context } from '../../../context/Context';
import LiveChat from '../live-chat/LiveChat';
import "./MiniChatContainer.css";

export const MiniChatContainer = () => {
  // Context API
  const { colors, t, i18n, showMiniChat, setShowMiniChat } = useContext(Context);

  const toggleChatLive = () => {
    setShowMiniChat(prevShow => !prevShow);
  };

  // Determine the position based on the current language
  const isLTR = i18n.language === 'en' || i18n.language === 'de' || i18n.language === 'zh' || i18n.language === 'fr';
  
  return (
    <Box className="mini-chat-container">
      <motion.div
        onClick={toggleChatLive}
        whileTap={{ scale: 1.02 }}
        className="mini-chat-icon-container"
        style={{ 
          display: 'flex',
          alignItems: 'center', 
          textAlign: 'center',
          position: 'fixed', // Ensure the icon is fixed
          right: isLTR ? '20px' : 'unset',
          left: !isLTR ? '20px' : 'unset',
        }}>
          {showMiniChat ? 
            <Tooltip title={t("closeMiniChat")} placement="top" arrow>
              <span className="cursor-pointer">
                <IconComponent        
                  icon={
                    <IoClose
                      style={{
                        color: colors.grey[900],
                      }}
                      className="chat-icon"
                    />
                  } 
                />
              </span>
            </Tooltip>
            : 
            <Tooltip title={t("openMiniChat")} placement="top" arrow>
              <span className="cursor-pointer">
                <IconComponent        
                  icon={
                    <SiChatbot
                      style={{
                        color: colors.grey[900],
                      }} 
                      className="chat-icon"
                    />
                  } 
                />
              </span>
            </Tooltip>
          }
      </motion.div>
      <LiveChat key="LiveChat" />
    </Box>
  );
}
