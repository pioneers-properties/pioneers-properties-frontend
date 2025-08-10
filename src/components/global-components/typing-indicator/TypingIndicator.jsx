import React from 'react';
import { useSelector } from 'react-redux';
import { selectTypingUsers } from '../../../redux/features/chat/chatSlice';

const TypingIndicator = () => {
  const typingUsers = useSelector(selectTypingUsers);

  // Add a null check and provide a default empty array
  const displayUsers = typingUsers || [];

  return (
    <div className="typing-indicator">
      {displayUsers.length > 0 && (
        <p>{displayUsers.join(', ')} is typing...</p>
      )}
    </div>
  );
};

export default TypingIndicator;
