import React from 'react';
import { Box, Typography } from '@mui/material';

const Notification = ({ messages, onMessageClick }) => {
  return (
    <Box>
      {messages.length > 0 ? (
        messages.map((message, index) => (
          <Box key={index} onClick={() => onMessageClick(message)}>
            <div className={`bg-gray-700 self-end w-auto rounded-2xl rounded-br-none overflow-hidden shadow-md m-2`}>
              {/* Check if media exists and render accordingly */}
              {message.media && message.media.filePath && (
                message.media.mediaType === 'video' ? (
                  <video
                    src={message.media.filePath}
                    controls
                    className="w-full object-cover rounded-lg transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                    style={{ maxHeight: '140px' }}
                  />
                ) : (
                  <img
                    src={message.media.filePath}
                    alt={message.media.fileName}
                    className="w-full object-cover rounded-lg transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                    style={{ maxHeight: '140px' }}
                  />
                )
              )}
              {message.text && (
                <div className="self-end mt-1 text-white px-5 py-3 rounded-2xl rounded-br-none break-words">
                  {message.text}
                </div>
              )}
            </div>
          </Box>
        ))
      ) : (
        <Typography variant="body2">No new messages</Typography>
      )}
    </Box>
  );
};

export default Notification;
