// LiveChat.js
import React, { useContext, useState } from 'react';
import { Segment } from "semantic-ui-react";
import { ThemeProvider } from 'styled-components';
import { useTheme } from "@mui/material";
import { tokens } from "../../../theme";
import "./LiveChat.css";
import { Context } from '../../../context/Context';
import ChatHeader from '../chat-header/ChatHeader';
import ChatSidebar from '../chat-sidebar/ChatSidebar';
import ChatPanel from '../chat-panel/ChatPanel';
import EditMessage from '../edit-message/EditMessage'; // Assuming you have this component
import { FaArrowLeftLong } from "react-icons/fa6";


const LiveChat = () => {
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    const { t, i18n, showMiniChat, editMiniChat, setEditMiniChat, showUserChat, setShowMiniChat } = useContext(Context);
    const [editMessageId, setEditMessageId] = useState(null); // State to hold the ID of the message being edited

    const themes = {
        background: "var(--color-primary)",
        width: "100%",
        fontFamily: 'Helvetica Neue',
        fontWeight: "bold",
        headerBgColor: colors.grey[900],
        headerFontColor: colors.grey[500],
        headerFontSize: '12px',
        botBubbleColor: colors.grey[900],
        botFontColor: colors.grey[500],
        userBubbleColor: colors.grey[500],
        userFontColor: colors.grey[900],
        botFontSize: '12px',
        userFontSize: '12px',
        botFontStyle: {
            fontFamily: 'Helvetica Neue',
            fontWeight: 'bold',
        },
        userFontStyle: {
            fontFamily: 'Helvetica Neue',
            fontWeight: 'bold',
        },
        inputFontColor: colors.grey[500],
        inputFontSize: '12px',
    };

    return (
        <>
            {showMiniChat && (
                <div 
                    id='chat-container' 
                    className="chat-container" 
                    style={{
                        left: i18n.language === 'en' ? '0px' : 'unset',
                        right: i18n.language === 'ar' ? '0px' : 'unset',
                        backgroundColor: colors.grey[900],
                    }}
                >
                    <ThemeProvider theme={themes}>
                        <Segment floated="left">
                            <div className="min-h-screen">
                                {/* Header */}
                                <ChatHeader title={t("miniChat")} 
                                    content={
                                        <FaArrowLeftLong 
                                        onClick={() => setShowMiniChat(false)}
                                        style={{
                                            transform: i18n.language === 'ar' ? "rotate(0deg)" : "rotate(180deg)", // Adjust rotation based on language
                                            cursor: "pointer"
                                        }} 
                                        fontSize="18" 
                                    />}
                                     />

                                {/* Sidebar */}
                                {!showUserChat && <ChatSidebar />}

                                {/* Chat panel */}
                                {showUserChat && (
                                    editMiniChat ? (
                                        <EditMessage id={editMessageId} />
                                    ) : (
                                        <ChatPanel
                                            setEditMiniChat={setEditMiniChat} 
                                            setEditMessageId={setEditMessageId}
                                        />
                                    )
                                )}
                            </div>
                        </Segment>
                    </ThemeProvider>
                </div>
            )}
        </>
    );
};

export default LiveChat;
