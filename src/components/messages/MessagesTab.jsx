import "../../styles/tokens.css"
import "../../styles/layout.css"
import "../../styles/mainComponent.css"

import { useContext, useEffect, useState } from 'react';

import Sidebar from "../Sidebar";
import SomethingWentWrong from "../Error";
import MessagesSidebar from "./MSidebar";
import { MessagesContext, MessagesProvider } from "../../contexts/MessageContext";
import MessagesDisplayColumn from "./MChannel";
import { CreateMessageProvider } from "../../contexts/CreateMessageContext";

/** This contains the whole messages tab. This is the parent of everything else to do with messages. */
export default function MessagesTab() {

  return (
    <div className="main-window">
      <MessagesProvider>
        <CreateMessageProvider>
          <MessagesSidebar/>
          <MessagesDisplayColumn/>
          {/* <SomethingWentWrong errorTitle="This page has not been finished" errorMessage="The Messages page is still being worked on :/"/> */}
        </CreateMessageProvider>
      </MessagesProvider>
    </div>
  )
}

