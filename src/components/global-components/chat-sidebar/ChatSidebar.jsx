import React, { useContext, useEffect, useState } from 'react';
import { Context } from '../../../context/Context';
import { getUsers } from '../../../redux/features/auth/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { CiImageOn } from "react-icons/ci";
import { getChatMessages } from '../../../redux/features/chat/chatSlice';


const ChatSidebar = () => {
    const { colors, user, imagePreview, activeUser, setActiveUser, setShowUserChat, shortenText, onlineUsers } = useContext(Context);
    const [latestMessages, setLatestMessages] = useState({});
    const dispatch = useDispatch();

    // To Access Auth State
    const { users } = useSelector((state) => state.auth);

    // Getting Users
    useEffect(() => {
        dispatch(getUsers());
    }, [dispatch]);

    const chatMessages = useSelector((state) => state.chatMessage.chatMessages);

    // Fetching Chat Messages
    useEffect(() => {
        dispatch(getChatMessages());
    }, [dispatch]);

    useEffect(() => {
        if (chatMessages && chatMessages.length > 0 && user && user._id) {
            const latestMessagesMap = {};

            chatMessages.forEach(message => {
                const { sender, receiver, createdAt, text, media } = message;

                if (sender && receiver) {
                    const senderId = sender._id || sender;
                    const receiverId = receiver._id || receiver;

                    if (senderId && receiverId) {
                        const otherUserId = senderId.toString() === user._id.toString() ? receiverId : senderId;

                        if (!latestMessagesMap[otherUserId] || new Date(createdAt) > new Date(latestMessagesMap[otherUserId].createdAt)) {
                            latestMessagesMap[otherUserId] = { text, media, createdAt };
                        }
                    }
                }
            });

            setLatestMessages(latestMessagesMap);
        }
    }, [chatMessages, user]);

    return (
        <aside
            className={`
                w-full md:w-80 p-4 overflow-y-auto transition-transform duration-300 ease-in-out
                md:translate-x-0 md:static md:block
            `}
            style={{ 
                maxHeight: 'calc(100vh - 64px)',
                background: colors.grey[900],
            }}
        >
            <ul className="space-y-4">
                {users.map((user) => {
                    const latestMessage = latestMessages[user._id];
                    const online = onlineUsers[user._id]; // Check if the user is online

                    return (
                        <li
                            key={user._id}
                            onClick={() => {
                                setActiveUser(user);
                                setShowUserChat(true);
                            }}
                            className={`flex items-center gap-3 cursor-pointer rounded-lg p-2 hover:bg-gray-500 transition-color ${online ? 'bg-green-200' : 'bg-gray-700'}`} // Change background color based on online status
                            aria-current={activeUser?._id === user._id ? 'true' : undefined}
                            style={{
                                border: `1px solid ${activeUser?._id === user._id ? colors.grey[600] : colors.grey[300]}`
                            }}
                        >
                            <div className="relative">
                                <img
                                    src={imagePreview === null ? user?.photo : imagePreview}
                                    alt="ProfileImg"
                                    className="w-10 h-10 rounded-full object-cover"
                                />
                                <span
                                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-gray-800 ${online ? 'bg-green-400' : 'bg-blue-600'}`}
                                    title={online ? 'Online' : 'Offline'}
                                />
                            </div>
                            <div className="flex-1 min-w-0 flex flex-col justify-evenly items-center">
                                <div className="flex flex-row justify-between items-center w-full">
                                    <p className="font-semibold truncate">{user.name}</p>
                                    {latestMessage && (
                                        <time className="text-xs text-gray-400 whitespace-nowrap">
                                            {new Date(latestMessage.createdAt).toLocaleTimeString()}
                                        </time>
                                    )}
                                </div>
                                <p className="text-sm text-gray-400 truncate">
                                    {latestMessage ? shortenText(latestMessage.text, 10) : 'No messages yet'}
                                </p>
                                <p className="text-sm text-gray-400 truncate">
                                    {latestMessage?.media && <CiImageOn />}
                                </p>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </aside>
    );
};

export default ChatSidebar;
