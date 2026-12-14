import "../../styles/tokens.css"
import "../../styles/layout.css"
import "../../styles/messages.css"

import { MessagesContext, MessagesProvider } from "../../contexts/MessageContext";
import { CreateMessageContext, CreateMessageProvider } from "../../contexts/CreateMessageContext";
import { useEffect, useContext , useRef } from "react"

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
    <div>
      <form onSubmit={handleOnSubmit} > 
        <input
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
          send!
        </button>
      </form>
    </div>
  )
}
