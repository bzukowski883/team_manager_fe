import { useContext, useState } from 'react';
import Sidebar from '../Sidebar';

import "../../styles/tokens.css"
import "../../styles/components.css"
import "../../styles/sidebar.css"
import { MessagesContext } from '../../contexts/MessageContext';


/** This is the sidebar for the message tab
 * 
 * The user can select the active channel with `channel nav buttons`
 */
export default function MessagesSidebar() {
  const {LoadedChannels, activeChannelID, setActiveChannelID} = useContext(MessagesContext)

  // this triggers everytime one of the channel nave buttons are pressed
  function handelClick(channel) {
    setActiveChannelID(channel.id)
    console.log(`handelClick:`, channel)
  }

  return (
    <Sidebar>
      <h2>Project 1</h2>
      {LoadedChannels.map((channel) => (
        <button 
          onClick={() => handelClick(channel)} 
          key={channel.id}
          className={activeChannelID === channel.id ? 'active-sidebar-nav-button' : 'deactive-sidebar-nav-button'}
        >{channel.displayName}</button>
      ))
      }
    </Sidebar>
  )
}

