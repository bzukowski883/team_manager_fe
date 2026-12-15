import "../../styles/tokens.css"
import "../../styles/layout.css"
import "../../styles/messages.css"
import "../../styles/components.css"

import { MessagesContext, MessagesProvider } from "../../contexts/MessageContext";
import { CreateMessageContext, CreateMessageProvider } from "../../contexts/CreateMessageContext";
import { useContext, useEffect, useState } from "react";
import { ProfilePicture } from "../user/ProfilePicture";
import { AuthContext } from "./../../contexts/AuthContext";
import DropdownMenu from "../DropdownMenu";

import MenuItem from '@mui/material/MenuItem';

export default function DisplayMessage ({message}) {
  const [includeUserInfo, setIncludeUserInfo] = useState(true);
  // console.log("MESSAGE:", message)
  const { displayName } = useContext(AuthContext);

  const { deleteMessage } = useContext(CreateMessageContext);
  const handelClickDelete = async (e) => {
    deleteMessage(message.id)
  } 

  return(
    <div className="display-message">
      <div className="pfp-bounds">
        <ProfilePicture className="pfp-display"/>
      </div>
      <div className="main-message-area">
        <div className="message-header">
          <div className="username-display">
            {message.user}
          </div>
          <div className="date-display">
            {new Date(message.date).toDateString()} {new Date(message.date).toLocaleTimeString()}
          </div>
          <div className="expanding-divider"></div>
          {(displayName === "moderator1337" || message.user === displayName) ? 
            <DropdownMenu>
                <MenuItem onClick={handelClickDelete}>Delete message</MenuItem>
                {/* <MenuItem>Edit message</MenuItem> */}
            </DropdownMenu> :
            <div></div>
          }
          
        </div>
        {message.message}
      </div>
    </div>
  )
}