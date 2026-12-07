import { useState } from 'react';
import Sidebar from '../Sidebar';

import "../../styles/tokens.css"
import "../../styles/components.css"
import "../../styles/sidebar.css"


/** This is the sidebar for the message tab
 * 
 * The user can select the active channel with `channel nav buttons`
 */
export default function MessagesSidebar({
  activeChannel,
  setActiveChannel
}) {
  // this triggers everytime one of the channel nave buttons are pressed
  function handelClick(channel) {
    setActiveChannel(channel.id)
    console.log(`handelClick:`, channel)
  }

  return (
    <Sidebar>
      <h2>Project 1</h2>
      {debugLoadedChannels.map((channel) => (
        <button 
          onClick={() => handelClick(channel)} 
          key={channel.id}
          className={activeChannel === channel.id ? 'active-sidebar-nav-button' : 'deactive-sidebar-nav-button'}
        >{channel.displayName}</button>
      ))
      }
    </Sidebar>
  )
}

//TODO: replace with non-temp 
const debugLoadedChannels = [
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
];