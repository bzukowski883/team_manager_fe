import "../../styles/tokens.css"
import "../../styles/layout.css"
import "../../styles/messages.css"

import { MessagesContext, MessagesProvider } from "../../contexts/MessageContext";
import { useContext, useEffect } from "react";

export default function DisplayMessage ({message}) {
  console.log("MESSAGE:", message)

  return(
    <div className="display-message">
      {message.message}
    </div>
  )
}