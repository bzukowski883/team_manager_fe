import { useMemo, useState, createContext, useEffect } from "react";
import { useMessagesSync } from "../hooks/messagesHooks";
import { useMessageChannelSync } from "../hooks/messagesChannelHooks";

export const MessagesContext = createContext()

export function MessagesProvider({ children }) {
  
  const [isLoading, setIsLoading] = useState(true);
  
  // this holds the channels loaded from the backend as an array of objects 
  const [LoadedChannels, setLoadedChannels] = useState([]);
  // This holds the opened text channel id
  const [activeChannelID, setActiveChannelID] = useState("");

  // holds the currently loaded messages in the current channel 
  const [messages, setMessages] = useState([]);

  const [Project, SetProject] = useState({id: "0001", name:"Project 1"});

  useMessageChannelSync(Project, setIsLoading, setLoadedChannels, activeChannelID, setActiveChannelID)

  useMessagesSync(activeChannelID, messages.length - 1, setIsLoading, setMessages)

  // this defaults the activeChannelID to the first loaded channel if its empty, only runs when LoadedChannels is updated
  useEffect(() => {
    if (activeChannelID === "" && LoadedChannels.length >= 1) {
      try {
        setActiveChannelID(LoadedChannels[0].id)
      } catch(error) {
        console.error("Error setting default active channel:", error, LoadedChannels);
      }
    }
  }, [LoadedChannels])

  return (
    <MessagesContext.Provider value={{
      isLoading, setIsLoading,
      LoadedChannels, setLoadedChannels,
      activeChannelID, setActiveChannelID,
      messages, setMessages,
      Project, SetProject
    }}>
      {children}
    </MessagesContext.Provider>
  )
}