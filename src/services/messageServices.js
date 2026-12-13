import { fetchMessages, fetchMessageChannels } from "../api/messages";

/**
 * 
 * @param {int} channelID -> the ID of the channel
 * @param {int} startMessageIndex -> index of the message starting from the most recent message 
 * @param {int} getMessageCount -> the number of messages after start index to get.
 * @returns 
 */
export async function GetMessages(channelID, startMessageIndex = 0, getMessageCount) {
  let response = await fetchMessages(channelID, startMessageIndex, getMessageCount)
  console.log(`response:`, response.data);
  return response.data
}

export async function GetMessageChannels() {
  let response = await fetchMessageChannels()
  console.log(`response:`, response.data);
  return response.data
}