import "../../styles/tokens.css"
import "../../styles/messages.css"

// import SendIcon from "../../assets/send.svg"

import { MessagesContext, MessagesProvider } from "../../contexts/MessageContext";
import { CreateMessageContext, CreateMessageProvider } from "../../contexts/CreateMessageContext";
import { useEffect, useContext , useRef } from "react"

import { SVGProps } from "react";


export function CreateMessageBox() {

  const {
    editingMessageData, setEditingMessageData,
    handleDataChange,
    handleMessageSubmit,
    handleOnSubmit,
    deleteMessage,
    resetEditor,
  } = useContext(CreateMessageContext);
    
  return (
    <form className="create-message-box" 
      onSubmit={handleOnSubmit} > 
      <input
        className="message-input-box"
        id="message" 
        name="message"
        required 
        placeholder="Speak your mind..." 
        type="text"
        value={editingMessageData.message}
        onChange={handleDataChange}
      />
      <button 
        placeholder="test"
        type="submit"
      >
        Send!
      </button>
    </form>
  )
}
