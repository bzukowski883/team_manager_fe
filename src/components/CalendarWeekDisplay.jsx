import "../styles/tokens.css"
import "../styles/mainComponent.css"
import "../styles/components.css"
import "../styles/calendar.css"
import DisplayEvent from "./CalendarEventDisplay"
import { LONG_DAY_NAMES } from "../utils/dateTimeUtils"
import { useContext, useState } from "react"
import { EditEventContext } from "../contexts/CreateEventContext"
import { setDateToFormat } from "../utils/dateTimeUtils"
import { CalendarContext } from "../contexts/CalendarContext"

export default function CalendarWeekDisplay({
}) {
  const { handleDateClick, openEditor } = useContext(EditEventContext)
  const { isLoading, columnEvents, HOUR_SCALE_IN_PX } = useContext(CalendarContext)
  let curDay = new Date();
  curDay.setHours(0, 0, 0, 0)
  const columnSize = ( 1 / LONG_DAY_NAMES.length ) * 100;
  let weekStart = new Date(curDay)
  weekStart.setDate(weekStart.getDate() - weekStart.getDay())

  
  return (
    <div className="calendar-display">
      <CalendarDisplayColumns style={{ "--column-size": `${columnSize}%`, "--hour-size":`${HOUR_SCALE_IN_PX}px` }}>
        {LONG_DAY_NAMES.map((day, index) => {
          let dayInLoop = new Date(weekStart)
          dayInLoop.setDate( weekStart.getDate() + index )
          let eventDay = setDateToFormat(dayInLoop)
          

          return (  
            <DisplayEventColumn 
              key={dayInLoop.getDate()} 
              day_name={day} 
              onClick={() => {
                        handleDateClick(eventDay)}
                      }
            >
              {isLoading 
              ? ( <h1>loading</h1> )
              : ((columnEvents?.get(eventDay) ?? []).map((columnEvent) => {
                  return(
                    <DisplayEvent key={columnEvent.id} event={columnEvent} eventDay={eventDay} HOUR_SCALE_IN_PX={HOUR_SCALE_IN_PX}/>
                  )
                })
              )}
            </DisplayEventColumn>
          );
        })}
      </CalendarDisplayColumns>
    </div>
  )
}

export function CalendarDisplayColumns({
  children, style}) {
  return (
    <div className="calendar-display-wiget">
      <div className="calendar-display-day-labels">days</div>
      <div className="calendar-display-hour-labels">side</div>
      <div className="calendar-display-columns" style={style}>
        {children}
      </div>
    </div>
  )
}

export function DisplayEventColumn({
  day_name = "Day",
  children, 
  style,
  onClick}) {
  return(
    <div className="display-event-column" style={style} onClick={onClick}>
      <div className="display-column-day-title">
        <div className="text-subtitle">{day_name}</div>
      </div>
      {children}
    </div>
  )
}

