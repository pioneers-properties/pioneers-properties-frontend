import React, { useContext } from 'react';
import { Context } from '../../../context/Context';
import MessageInput from '..//message-input/MessageInput';
import MessagesArea from '../messages-area/MessagesArea';

const ChatBotPanel = () => {
    const { 
        colors,
    } = useContext(Context);

    return (
        <div 
            className="chat-panel flex-1 flex flex-col justify-between items-center"
            style={{ 
                background: colors.grey[900],
                direction: 'ltr',
            }}
        >
            {/* Messages area */}
            <section className="flex-1 overflow-y-auto space-y-4 mt-1 w-full">
                <MessagesArea />
            </section>

            {/* Input box */}
                <MessageInput />
        </div>
    );
};

export default ChatBotPanel;
