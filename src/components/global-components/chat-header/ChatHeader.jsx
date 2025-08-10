import React, { useContext } from 'react'
import { Context } from '../../../context/Context';


const ChatHeader = ({title, content}) => {
  // App Contex
  const { isLTR } = useContext(Context);
  return (
      <header className="flex items-center justify-between text-white bg-mainColor p-2 sticky top-0 z-10"
        style={{
          direction: isLTR ? 'ltr' : 'rtl',
        }}
      >
        <h1 className="chat-header-title font-semibold">{title}</h1>
        {content}
      </header>
  )
}

export default ChatHeader