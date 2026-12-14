import { useEffect, useContext } from "react";
import { GetMessages } from "../services/messageServices"
import WSService from "../services/WebSocketService";

//this is the fetch for the db data
export function useMessagesSync(activeChannelID, startMessageIndex, setIsLoading, setMessages){

  // fetches all user data from the db
  useEffect(() => {
    const fetchMessages = async () => {
      
      const NUM_OF_MESSAGES_TO_GET = 50

      setIsLoading(true);
      try {
        setMessages(await GetMessages(activeChannelID, startMessageIndex, NUM_OF_MESSAGES_TO_GET));
      } catch (error) {
        console.error("Error fetching messages:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMessages();
  }, [activeChannelID, startMessageIndex]);

  //creates the event listeners for the messages
  useEffect(() => {
    const handleMessageCreated = (message) => {
      setMessages(prev => [
        ...prev,
        message
      ]);
    };

    const handleMessageUpdated = (updatedMessage) => {
      setEvents(prev =>
        prev.map(message => message.id === updatedMessage.id
          ? updatedMessage
          : message
        )
      );
    };

    const handleMessageDeleted = (deletedId) => {
      setMessages(prev =>
        prev.filter((message) => message.id !== deletedId.id)
      );
    };

    WSService.on(
      "messageCreated",
      handleMessageCreated
    );

    WSService.on(
      "messageUpdated",
      handleMessageUpdated
    );

    WSService.on(
      "messageDeleted",
      handleMessageDeleted
    )

    return () => {
      WSService.off(
        "messageCreated",
        handleMessageCreated
      )
      
      WSService.off(
        "messageUpdated",
        handleMessageUpdated
      )

      WSService.off(
        "messageDeleted",
        handleMessageDeleted
      )
    }
  }, []);

}