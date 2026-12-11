import "../styles/tokens.css"
import "../styles/mainComponent.css"
import "../styles/components.css"
import "../styles/calendar.css"
import { useContext } from "react"
import Sidebar from "./Sidebar";
import CreateEventBox from "./CalEventCreation.jsx"
import CalendarWeekDisplay from "./CalendarWeekDisplay.jsx"
import { CalendarProvider, CalendarContext } from "../contexts/CalendarContext.jsx"
import { EditEventContext } from "../contexts/CreateEventContext.jsx"
import { EditEventProvider } from "../contexts/CreateEventContext.jsx"

export default function CalendarWrapper() {
  return (
    <CalendarProvider>
      <EditEventProvider>
        <Calendar/>
      </EditEventProvider>
    </CalendarProvider>
  )
}

function Calendar(){
  // the vertical zoom value / how far apart are each hour on each column 
  const { viewEditEvent } = useContext(EditEventContext)

  return(
    <div className="main-window">
      <Sidebar>
        <img width="45px" src="https://www.gstatic.com/images/branding/productlogos/calendar_2026_22/v2/png/calendar_2026_22_96dp.png" alt="(currently google) calendar logo"/>
        <select>
          <option>Schedule</option>
          <option>Week</option>
          <option>Month</option>
        </select>
        <div>setting 1</div>
        <div>setting 2</div>
        <div>setting 3</div>
        <div>setting 4</div>
        <div>etc...</div>
      </Sidebar>
      <CalendarWeekDisplay/>
      { viewEditEvent && <CreateEventBox sizeX="500px"/>}
    </div>)
}