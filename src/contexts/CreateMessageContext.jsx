import { useMemo, useState, createContext, useEffect, useContext } from "react";
import { useMessagesSync } from "../hooks/messagesHooks";

import { DeleteMessage } from "../services/messageServices";
import { CreateNewMessage } from "../services/messageServices";
import { AuthContext } from "./AuthContext";
import { MessagesContext } from "./MessageContext";

export const CreateMessageContext = createContext();

export function CreateMessageProvider({children}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // id is deleted before its sent to the backend so I'm not sure its here first but I dont wanna mess with it. :/ (yet)
  const [editingMessageData, setEditingMessageData] = useState({
    id: '',
    message: '',
    user: '',
    channelID: '',
    date: '',
  })

  const resetEditor = () => {
    setEditingMessageData({
    id: '',
    message: '',
    user: '',
    channelID: '',
    date: '',
    });
  };
  
  // run everytime the message box is changed.
  const handleDataChange = (e) => { // for whatever reason seemingly only this can actually set the values of editingMessageData
      const { name, value } = e.target;
      changeValue(name, value);
  };

  // this actually does the value changing 
  const changeValue = (name, value) => {
    console.log(`Change `, name, `:`, value)
    setEditingMessageData((prev) => ({
      ...prev,
      [name]: value
      }));
  }

  const { activeChannelID } = useContext(MessagesContext);
  const { displayName } = useContext(AuthContext);

  /** Finalizes the message and sends it to the backend. */ 
  const handleOnSubmit = async (e) => {
    // Prevent the browser from reloading the page if triggered by a <form>
    if (e && e.preventDefault) {
      e.preventDefault(); 
    }

    setIsSubmitting(true);
    setError(null);
    
    // Build the payload to send using current state + fresh date/user
    // editingMessageData doesn't really need to be kept up to date with this because this is set everytime its submitted 
    const payloadToSend = {
      ...editingMessageData,
      user: displayName ?? '',
      date: new Date().toISOString(),
      channelID: activeChannelID,
    };
    
    try{
      console.log(`attempt to submit message:`, payloadToSend)

      let response = await CreateNewMessage(payloadToSend);
      console.log(`send message to backend response:`, response);

      resetEditor();
    } catch (err) {
      console.error('Failed to create message:', err);
      setError(err.message || 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function deleteMessage(id) {
    console.log(`deleteMessage: ID=${id}`)
    let response = await DeleteMessage(id);
    console.log(response)
  }

  
  
  return(
    <CreateMessageContext.Provider value={{
      editingMessageData, setEditingMessageData,
      isSubmitting, setIsSubmitting,
      error, setError,
      resetEditor,
      handleDataChange,
      handleOnSubmit,
      deleteMessage,
    }}>
      {children}
    </CreateMessageContext.Provider>
  );
}