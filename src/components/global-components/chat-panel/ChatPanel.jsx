import React, { useContext, useEffect, useState } from 'react';
import { Context } from '../../../context/Context';
import { MdMoreHoriz } from 'react-icons/md';
import AddMessage from '../add-message/AddMessage';
import { useDispatch, useSelector } from 'react-redux';
import { deleteChatMessage, getChatMessages, clearAllUserChats } from '../../../redux/features/chat/chatSlice';
import { FaArrowLeftLong } from "react-icons/fa6";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import Message from '../message/Message';
import "./ChatPanel.css";

const ChatPanel = ({ setEditMiniChat, setEditMessageId }) => {
    const { 
        i18n, 
        activeUser, 
        setShowUserChat, 
        colors,
        user,
        onlineUsers,
    } = useContext(Context);
    const dispatch = useDispatch();
    const [userMessages, setUserMessages] = useState([]);


    // Get Messages
    const chatMessages = useSelector((state) => state.chatMessage.chatMessages);

    // Fetching Chat Messages
    useEffect(() => {
        dispatch(getChatMessages());
    }, [dispatch]);
    
    // Update userMessages when chatMessages or activeUser changes
    useEffect(() => {
        if (chatMessages && chatMessages.length > 0 && activeUser && activeUser._id) {
            const filteredMessages = chatMessages.filter(message => {
                // Defensive checks to prevent undefined errors
                if (!message || !message.sender || !message.receiver) {
                    // console.warn('Invalid message structure:', message);
                    return false; // Skip invalid messages
                }

                // Extract sender and receiver IDs
                const senderId = message.sender._id || message.sender; // Access _id if sender is an object
                const receiverId = message.receiver._id || message.receiver; // Access _id if receiver is an object
                // Check if the message involves the active user
                return (
                    senderId === activeUser._id.toString() || 
                    receiverId === activeUser._id.toString()
                );
            });

            // Create a unique set of messages based on message ID
            const uniqueMessages = Array.from(new Map(filteredMessages.map(msg => [msg._id, msg])).values());

            // Sort messages by creation date
            const sortedMessages = uniqueMessages.sort((a, b) => 
                new Date(a.createdAt) - new Date(b.createdAt)
            );

            setUserMessages(sortedMessages);
        }
    }, [chatMessages, activeUser, user]);

    const delMessage = async (messageId) => {
        await dispatch(deleteChatMessage(messageId));
    };

    // handleClearAllUserChats 
    const handleClearAllUserChats = async () => {
        await dispatch(clearAllUserChats());
    };
            

    // Confirm message deletion
    const confirmDelete = (messageId) => {
        confirmAlert({
            title: "Delete message",
            message: "Are you sure you want to delete this message?",
            buttons: [
                {
                    label: "Delete",
                    onClick: () => delMessage(messageId),
                },
                {
                    label: "Cancel",
                },
            ],
        });
    };

    return (
        <div 
            className="chat-panel flex-1 flex flex-col justify-between"
            style={{ 
                background: colors.grey[900],
                direction: i18n.language === 'en' ? 'ltr' : 'rtl',
            }}
        >
            {/* Chat header */}
            <div className="flex flex-row justify-between items-center">
                <FaArrowLeftLong 
                    onClick={() => {setShowUserChat(false)}}
                    style={{
                        transform: i18n.language === 'en' ? "rotate(0deg)" : "rotate(180deg)", // Adjust rotation based on language
                        cursor: "pointer"
                    }} 
                    fontSize="18" 
                />
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <img
                            src={activeUser?.photo}
                            alt={activeUser?.name}
                            className="w-10 h-10 rounded-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                        <span
                            className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-gray-800 ${
                                onlineUsers[activeUser?._id] ? 'bg-green-400' : 'bg-slate-600'
                            }`}
                            title={onlineUsers[activeUser?._id]  ? 'Online' : 'Offline'}
                        />
                    </div>
                    <div>
                        <h3 className="item-font font-semibold">{activeUser?.phone}</h3>
                    </div>
                </div>
                <button
                    onClick={handleClearAllUserChats}
                    aria-label="More options"
                    className="text-gray-400 hover:text-gray-200 text-2xl"
                >
                    <MdMoreHoriz fontSize="18" />
                </button>
            </div>

            {/* Messages area */}
            <section className="flex-1 overflow-y-auto space-y-4 pr-2 mt-1">
                {userMessages.length > 0 ? (
                    userMessages.map((message) => {
                        const { _id, text, media, sender } = message;
                        return (
                            <div 
                                key={_id} 
                                className={`flex flex-col ${
                                    (sender?._id || sender) === activeUser._id ? 'items-end' : 'items-start'
                                }`}
                            >
                                <Message 
                                    _id={_id} 
                                    text={text} 
                                    media={media} 
                                    sender={sender}
                                    activeUser={activeUser}
                                    confirmDelete={confirmDelete} 
                                    setEditMiniChat={setEditMiniChat}
                                    setEditMessageId={setEditMessageId}
                                />
                            </div>
                        );
                    })
                ) : (
                    <div className="text-gray-400 text-center">No messages yet</div>
                )}
            </section>

            {/* Input box */}
            <div className="mt-4">
                <AddMessage activeUser={activeUser} />
            </div>
        </div>
    );
};

export default ChatPanel;
