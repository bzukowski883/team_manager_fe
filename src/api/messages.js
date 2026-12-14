import axios from "axios"

export async function fetchMessages(ChannelID, startMessageIndex, getMessageCount) {
  console.log("GARY PRINT: fetchMessages",  {ChannelID})

  try {
    let foo = await axios.post("/api/messages/read", {ChannelID, startMessageIndex, getMessageCount});
    // console.log("await axios.post(\"/api/messages/read\", {ChannelID})", foo);
    return foo
  } catch(error) {
    console.log("error with fetchMessages(): ", error);
  }
}

export async function fetchMessageChannels() {
  try {
    return await axios.post("/api/messages/channels")  
  } catch(error) {
    console.log("Error when fetchMessageChannels", error)
    console.log("Error when fetchMessageChannels", error.data.message)
  }
}

export async function createNewMessage(data) {
  try {
    return await axios.post("/api/messages/create", data);  
  } catch(error){
    console.log("Error when createNewMessage", error);
  }
}

export async function deleteMessage(id) {
  try {
    return await axios.post("/api/messages/delete", {id})  
  } catch(error) {
    console.log("Error when deleteMessage", error);
  }
}