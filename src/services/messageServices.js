import { fetchMessages, fetchMessageChannels, deleteMessage, createNewMessage } from "../api/messages";

/**
 * 
 * @param {int} channelID -> the ID of the channel
 * @param {int} startMessageIndex -> index of the message starting from the most recent message 
 * @param {int} getMessageCount -> the number of messages after start index to get.
 * @returns 
 */
export async function GetMessages(channelID, startMessageIndex = 0, getMessageCount) {
  try {
    let response = await fetchMessages(channelID, startMessageIndex, getMessageCount);
    console.log(`GetMessages service response:`, response.data);
    return response.data
  } catch(error) {
    console.error(`GARY: error while Getting Messages from channel: ${channelID}`, error)
  }
}

export async function GetMessageChannels() {
  let response = await fetchMessageChannels();
  console.log(`GetMessageChannels service response:`, response.data);
  return response.data
}

export async function CreateNewMessage(data) {
  try {
    delete data.id
    let response = await createNewMessage(data);
    console.log(`CreateNewMessage service response`)
  } catch(error) {
    console.error(`GARY: error during createNewMessage service : ${JSON.stringify(data, null, 2)}`, error)
  }
}

export async function DeleteMessage(id) {
  try {
    let response = await deleteMessage(id);
    console.log(`DeleteMessage(${id}) service response`, response.data);
    return response.data
  } catch(error) {
    console.error(`GARY: error during deleteMessage service : ${id}`, error);
  }
  
}