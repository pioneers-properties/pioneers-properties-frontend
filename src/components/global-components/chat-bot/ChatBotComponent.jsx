// ChatBotComponent.js
import React, { useContext } from 'react';
import { Segment } from "semantic-ui-react";
import { ThemeProvider } from 'styled-components';
import { useTheme } from "@mui/material";
import { tokens } from "../../../theme";
import { Context } from '../../../context/Context';
import ChatHeader from '../chat-header/ChatHeader';
import ChatBotPanel from '../chat-bot-panel/ChatBotPanel';
import { FaArrowLeftLong } from "react-icons/fa6";
import ChatbotContainer from '../chatbot-container/ChatbotContainer';


const ChatBotComponent = () => {
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    const { t, showChatBot, setStartChatBot, startChatBot } = useContext(Context);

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
            {showChatBot && (
                <div 
                    id='chat-container' 
                    className="chat-container" 
                    style={{
                        left: '0px',
                        backgroundColor: colors.grey[900],
                    }}
                >
                    <ThemeProvider theme={themes}>
                        <Segment floated="left">
                            <>
                                {
                                    !startChatBot &&
                                    <ChatbotContainer />
                                }
                                 {
                                    startChatBot && (
                                        <>
                                        <ChatHeader 
                                            title={t("chat.botChat")}
                                            content={<FaArrowLeftLong 
                                                onClick={() => {setStartChatBot(false)}}
                                                style={{
                                                    transform: "rotate(180deg)", // Adjust rotation based on language
                                                    cursor: "pointer"
                                                }} 
                                                fontSize="18" 
                                            />}
                                            />
                                        <ChatBotPanel />
                                        </>
                                    )
                                }
                            </>
                        </Segment>
                    </ThemeProvider>
                </div>
            )}
        </>
    );
};

export default ChatBotComponent;
