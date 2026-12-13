import { useEffect, useContext, use } from "react";
import { GetMessageChannels } from "../services/messageServices";
import WSService from "../services/WebSocketService";

//this is the fetch for the db data
export function useMessageChannelSync(projectID, setIsLoading, setLoadedChannels, activeChannelID, setActiveChannelID) {

  // fetches all user channels data from the db
  useEffect(() => {
    const fetchMessageChannels = async () => {
      
      setIsLoading(true);
      try {
        setLoadedChannels(await GetMessageChannels());
      } catch(error) {
        console.error("Error fetching events:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMessageChannels();
  }, [projectID]); 

  //creates the event listeners for the message channels
  useEffect(() => {
    const handelMessageChannelCreated = (channel) => {
      setLoadedChannels(prev => [
        ...prev,
        channel
      ]);
    };

    const handelMessageChannelUpdated = (updatedChannel) => {
      setLoadedChannels(prev =>
        prev.map(channel => channel.id === updatedChannel.id
          ? updatedChannel
          : channel
        )
      );
    };

    // const handelMessageChannelDeleted = (deletedId) => 

    WSService.on(
      "channelCreated",
      handelMessageChannelCreated
    );

    WSService.on(
      "channelUpdated",
      handelMessageChannelUpdated
    );

    return () => {
      WSService.off(
        "channelCreated",
        handelMessageChannelCreated
      );

      WSService.off(
        "channelUpdated",
        handelMessageChannelUpdated
      );
    }
  }, []);

}


