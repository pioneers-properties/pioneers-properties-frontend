// MessagesArea.jsx
import React, { useContext, useEffect, useRef, Suspense, lazy } from 'react';
import { Context } from '../../../context/Context';

const ChatBotMessage = lazy(() => import('../chat-bot-message/ChatBotMessage'));

const MessagesArea = () => {
  const { t, i18n, chatBotMessages = [], isChatBotLoading } = useContext(Context);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    inputRef.current?.focus();
  }, [chatBotMessages]);

  return (
    <div
      className="flex-1 overflow-y-auto p-4 space-y-6 h-full"
      style={{ direction: i18n?.language === 'en' ? 'rtl' : 'ltr' }}
    >
      {(!Array.isArray(chatBotMessages) || chatBotMessages.length === 0) ? (
        <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
          <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          <p className="text-xl font-medium">{t("chat.startConversation")}</p>
        </div>
      ) : (
        chatBotMessages.map((message, index) => (
          <Suspense
            key={message.id || index}
            fallback={<div className="text-sm text-gray-500">Loading message...</div>}
          >
            <ChatBotMessage
              message={message.text}
              isAi={message.isAi}
              audio={message.audio}
              links={message.links || []}
              translations={message.translations}
              developerList={message.developers || message.developerList || []}
            />
          </Suspense>
        ))
      )}

      {isChatBotLoading && (
        <div className="flex items-center justify-center space-x-2 p-4">
          <div className="animate-bounce h-2 w-2 bg-customColor rounded-full"></div>
          <div className="animate-bounce h-2 w-2 bg-customColor rounded-full delay-100"></div>
          <div className="animate-bounce h-2 w-2 bg-customColor rounded-full delay-200"></div>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessagesArea;
