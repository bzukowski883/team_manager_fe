import "../../styles/tokens.css"
import "../../styles/layout.css"
import "../../styles/mainComponent.css"

import { useState } from 'react';

import Sidebar from "../Sidebar";
import SomethingWentWrong from "../Error";
import MessagesSidebar from "./MSidebar";

/** This contains the whole messages tab. This is the parent of everything else to do with messages. */
function MessagesTab() {
  // This holds the currently loaded text channel 
  // Note: I'm thinking this should hold channel unique ids that are loaded from the back end
  const [activeChannel, setActiveChannel] = useState("");

  return (
      <div className="main-window">
          <MessagesSidebar activeChannel={activeChannel} setActiveChannel={setActiveChannel}/>
          <SomethingWentWrong errorTitle="This page has not been finished" errorMessage="The Messages page is still being worked on :/"/>
      </div>
  )
}

export default MessagesTab;