import "../../styles/tokens.css"
import "../../styles/layout.css"
import "../../styles/messages.css"


import { MessagesContext, MessagesProvider } from "../../contexts/MessageContext";
import { useContext, useEffect } from "react";
import DisplayMessage1 from "./displayMessage";
import { CreateMessageBox } from "./CreateMessageBox";

/** the flex column under the messages tab that displays the messages in a scrollable column.*/
export default function MessagesDisplayColumn() {

  const {isLoading, messages, columnMessages} = useContext(MessagesContext);

  return(
    <div className="display-channel">
      <CreateMessageBox/>
      <div className="messages-display-column">
        <div className="inner-messages-display-column">
          {isLoading
          ? ( <h1>loading</h1> )
          : messages?.map((message, index) => {
              return(
                <DisplayMessage1 message={message} key={index}/>
              )
            })
          }
        </div>
      </div>
    </div>
  );
}
