import { useState } from 'react'

import "./../styles/tokens.css"
import "./../styles/layout.css"
import "./../styles/mainComponent.css"

import Header from './../components/Header';
import SomethingWentWrong from "./../components/Error";
import Calendar from "./../components/Calender";
import MessagesTab from './messages/MessagesTab';

export default function Dashboard({
    currentScreen, 
}) {
    const [IcludeSidebarButton, setIcludeSidebarButton] = useState(false)
    const loadedTabs = [
        {
            id:"calendar",
            displayName: "Calendar"
        },
        {
            id:"messages",
            displayName: "Messages"
        },
    ];

    console.log(`Dashboard: loadedTabs:`, loadedTabs);
    
    return (
        <div className="page-shell">
        <header className="page-header"><Header currentScreen={currentScreen} loadedTabs={loadedTabs} IcludeSidebarButton={IcludeSidebarButton}/></header>
        <main className="page-main-body">
            {
                {
                calendar: 
                    <Calendar/>,
                messages: 
                    <MessagesTab/>
                }[currentScreen] || <SomethingWentWrong/>
            }
        </main>
    </div>
    )
}