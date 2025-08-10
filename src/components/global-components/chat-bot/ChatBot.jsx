import React, { useContext } from 'react';
import { Box, Tooltip } from '@mui/material';
import { IconComponent } from '../header/IconComponent';
import { SiChatbot } from "react-icons/si";
import { IoClose } from "react-icons/io5";
import { motion } from "framer-motion";
import { Context } from '../../../context/Context';
import ChatBotComponent from './ChatBotComponent';
import "./ChatBot.css"

export const ChatBot = () => {
  // Context API
  const { colors, t, showChatBot, setShowChatBot } = useContext(Context);
  const toggleChatBot = () => {
    setShowChatBot(prevShow => !prevShow);
  };

  return (
    <Box className="mini-chat-container">
      <motion.div
      onClick={toggleChatBot}
        whileTap={{ scale: 1.02 }}
        className="mini-chat-icon-container"
        style={{ 
          display: 'flex',
          alignItems: 'center', 
          textAlign: 'center',
          position: 'fixed', // Ensure the icon is fixed
          right: "20px",
        }}>
          {showChatBot ? 
            <Tooltip title={t("chat.closeChatBot")} placement="top" arrow>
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
            <Tooltip title={t("chat.openChatBot")} placement="top" arrow>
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
      <ChatBotComponent key="ChatBot" />
    </Box>
  );
}