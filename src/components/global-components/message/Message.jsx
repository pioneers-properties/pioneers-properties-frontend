// Message.js
import React, { useContext } from 'react';
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import './Message.css';
import { Context } from '../../../context/Context';

const Message = ({ _id, text, media, confirmDelete, setEditMiniChat, setEditMessageId, sender, activeUser }) => {
    const { user } = useContext(Context);
    const toggleEditChatBot = () => {
        setEditMiniChat(true); // Set the edit state to true
        setEditMessageId(_id); // Set the ID of the message being edited
    };

    return (
        <>
            <div className={`${sender === activeUser._id ? 'bg-blue-600' : 'bg-gray-700'} self-end w-auto rounded-2xl rounded-br-none overflow-hidden shadow-md`}>
                {media && media.filePath && (
                    media.mediaType === 'video' ? (
                        <video
                            src={media.filePath}
                            controls
                            className="w-full object-cover rounded-lg transition-transform duration-300 hover:scale-105"
                            loading="lazy"
                            style={{ maxHeight: '140px' }}
                        />
                    ) : (
                        <img
                            src={media.filePath}
                            alt={media.fileName}
                            className="w-full object-cover rounded-lg transition-transform duration-300 hover:scale-105"
                            loading="lazy"
                            style={{ maxHeight: '140px' }}
                        />
                    )
                )}
                {text && (
                    <div className="self-end mt-1 text-white px-5 py-3 rounded-2xl rounded-br-none break-words">
                        {text}
                    </div>
                )}
            </div>
            {user.role === "superadmin" && (
                <div className='message-actions'>
                    <span className='edit-action' onClick={toggleEditChatBot}>
                        <FaEdit size={16} color={"green"} />
                    </span>
                    <span className='delete-action' onClick={() => confirmDelete(_id)}>
                        <FaTrashAlt size={16} color={"red"} />
                    </span>
                </div>
            )}
        </>
    );
};

export default Message;
