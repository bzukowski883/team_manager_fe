import axios from "axios"

export async function fetchMessages(ChannelID, startMessageIndex, getMessageCount) {
  
  switch (ChannelID) {
    case "0001":
      return {
        "data":[
          {
            id: "8832190",
            channelID: "0001",
            date: "",
            message: "a first message!"
          },
          {
            id: "54i9231",
            channelID: "0001",
            date: "",
            message: "a diffrent message?!?!"
          },
          {
            id: "523dsra",
            channelID: "0001",
            date: "",
            message: "another message!"
          },
          {
            id: "542179603",
            channelID: "0001",
            date: "",
            message: "a fourth message!"
          },
        ]
      }
    case "0002":
      return {
        "data":[
          {
            id: "71832943",
            channelID: "0002",
            date: "",
            message: "Wow look a message"
          },
        ]
      }
    default:
      return {
        "data":[
        ]
      }
  }
  
}

export async function fetchMessageChannels() {
  // return await axios.get("/api/messages")  
  //TODO: replace call to backend when available
  return {
    "data":[
      {
        id: "0001",
        displayName: "General"
      },
      {
        id: "0002",
        displayName: "Issues"
      },
      {
        id: "0003",
        displayName: "Off Topic"
      },
    ]
  }
}