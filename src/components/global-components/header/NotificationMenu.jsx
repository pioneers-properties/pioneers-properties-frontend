import React, { useContext, useState, useCallback, useMemo, useEffect } from "react";
import { Box, Menu, MenuItem, Divider, IconButton, Tooltip, Badge } from "@mui/material";
import { IconComponent } from "./IconComponent";
import Notification from "./notification/Notification";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import { tokens } from "../../../theme";
import { useTheme } from "@mui/material";
import { Context } from "../../../context/Context";
import { t } from "i18next";
import { motion } from "framer-motion";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { getChatMessages } from "../../../redux/features/chat/chatSlice";

export const NotificationMenu = () => {
  const { user } = useContext(Context);
  const theme = useTheme();
  const dispatch = useDispatch();
  const colors = tokens(theme.palette.mode);
  const [userMessages, setUserMessages] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const open = useMemo(() => Boolean(anchorEl), [anchorEl]);

  // Get Messages
  const chatMessages = useSelector((state) => state.chatMessage.chatMessages);

  // Fetching Chat Messages
  useEffect(() => {
    dispatch(getChatMessages());
  }, [dispatch]);

  // Initialize messages state with localStorage
  useEffect(() => {
    const clickedMessageIds = JSON.parse(localStorage.getItem(`clickedMessages_${user?._id}`)) || [];


    if (chatMessages && chatMessages.length > 0 && user && user._id) {
      const filteredMessages = chatMessages.filter(message => {
        if (!message || !message.sender) {
          console.warn('Invalid message structure:', message);
          return false;
        }

        const senderId = message.sender._id || message.sender;
        const receiverId = message.receiver ? (message.receiver._id || message.receiver) : null;

        // Allow messages where sender or receiver matches user, even if receiver is null
        return (
          senderId === user._id.toString() || 
          (receiverId && receiverId === user._id.toString())
        );
      });

      // Sort messages by creation date and get the latest ones
      const uniqueMessages = Array.from(new Map(filteredMessages.map(msg => [msg._id, msg])).values())
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) // Sort by latest
        .slice(0, 5); // Limit to the latest 5 messages

      // Filter out clicked messages
      const messagesToDisplay = uniqueMessages.filter(msg => !clickedMessageIds.includes(msg._id));
      setUserMessages(messagesToDisplay);
    }
  }, [chatMessages, user]);

  const handleClick = useCallback((event) => {
    setAnchorEl(event.currentTarget);
    // Mark messages as viewed in localStorage
    if (user?._id) {
      localStorage.setItem(`messagesViewed_${user._id}`, 'true');
    }
  }, [user]);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const handleMessageClick = useCallback((message) => {
    console.log("Message clicked:", message);
    // Remove clicked message
    setUserMessages(prevMessages => {
      const updatedMessages = prevMessages.filter(msg => msg._id !== message._id);
      
      // Update local storage with clicked message ID
      const clickedMessageIds = JSON.parse(localStorage.getItem(`clickedMessages_${user._id}`)) || [];
      clickedMessageIds.push(message._id);
      localStorage.setItem(`clickedMessages_${user._id}`, JSON.stringify(clickedMessageIds));

      return updatedMessages;
    });
  }, [user]);

  const notificationBadge = useMemo(() => {
    const messagesViewed = user?._id 
      ? localStorage.getItem(`messagesViewed_${user._id}`) === 'true' 
      : true;

    return (
      <Badge
        onClick={handleClick}
        style={{
          color: colors.grey[500],
        }}
        badgeContent={!messagesViewed && userMessages.length > 0 ? userMessages.length : null}
        sx={{
          '& .MuiBadge-dot': {
            backgroundColor: "#d4af37",
            marginRight: "60px",
          },
          '& .MuiBadge-standard': {
            backgroundColor: "#d4af37",
            color: 'white',
            marginRight: "23px",
          },
        }}
      >
        <motion.div
          whileHover={{
            scale: 1.2,
            backdropFilter: "blur(3.5px)",
            webkitBackdropFilter: "blur(3.5px)",
            transition: {
              delay: 0.2,
              duration: 0.4,
            },
          }}
        >
          <IconButton size="small" aria-haspopup="true">
            <IconComponent icon={<NotificationsNoneIcon />} />
          </IconButton>
        </motion.div>
      </Badge>
    );
  }, [colors.grey, userMessages.length, user, handleClick]);

  return (
    <Box>
      <Box sx={{ display: "flex", zIndex: 4, alignItems: "center", textAlign: "center" }}>
        <Tooltip title={t("notification")} placement="bottom" arrow>
          {notificationBadge}
        </Tooltip>
      </Box>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
        sx={{
          "& .MuiMenu-paper": {
            backgroundColor: colors.grey[900],
          },
        }}
      >
        <Box
          style={{
            color: colors.grey[500],
          }}
          className="flex flex-col p-2"
        >
          <IoIosCloseCircleOutline className="cursor-pointer mb-2" onClick={handleClose} />
          <MenuItem>
            <Notification messages={userMessages} onMessageClick={handleMessageClick} />
            <Divider />
          </MenuItem>
        </Box>
      </Menu>
    </Box>
  );
};
