// Updated MessageReactions component to handle socket events for reactions

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addReaction } from '../../../redux/features/chat/chatSlice';

const MessageReactions = ({ messageId }) => {
    const dispatch = useDispatch();
    const [showReactions, setShowReactions] = useState(false);
    const reactions = ['👍', '❤️', '😂', '😮', '😢', '😡'];

    const handleReaction = (reaction) => {
        const reactionData = { messageId, reaction }; // Structure the reaction data
        dispatch(addReaction(reactionData)); // Dispatch the reaction to the Redux store
        setShowReactions(false); // Hide the reactions after selecting one
    };

    return (
        <div>
            <button onClick={() => setShowReactions(!showReactions)}>React</button>
            {showReactions && (
                <div className="reactions">
                    {reactions.map((reaction) => (
                        <span key={reaction} onClick={() => handleReaction(reaction)}>
                            {reaction}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MessageReactions;
