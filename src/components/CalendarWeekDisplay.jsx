import "../styles/tokens.css"
import "../styles/mainComponent.css"
import "../styles/components.css"
import "../styles/calendar.css"
import DisplayEvent from "./CalendarEventDisplay"
import { LONG_DAY_NAMES, setDateToUserView, setDateToFormat } from "../utils/dateTimeUtils"
import { useContext, useState } from "react"
import { EditEventContext } from "../contexts/CreateEventContext"
import { CalendarContext } from "../contexts/CalendarContext"

export default function CalendarWeekDisplay({
}) {
  const { handleDateClick, openEditor } = useContext(EditEventContext)
  const { isLoading, columnEvents, HOUR_SCALE_IN_PX, weekStart } = useContext(CalendarContext)
  let curDay = new Date();
  curDay.setHours(0, 0, 0, 0)
  const columnSize = ( 1 / LONG_DAY_NAMES.length ) * 100;

  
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
              {((columnEvents?.get(eventDay) ?? []).map((columnEvent) => {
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
  const { setWeeks } = useContext(CalendarContext)
  let leftArrow = "<"
  let rightArrow = ">"
  return (
    <div className="calendar-display-wiget">
      <div className="calendar-display-day-labels"
      style={{
        display: "flex",
        flexDirection: "column"
      }}>
        <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <button
          onClick={() => {setWeeks(prev => prev-1)}}
          >
            {leftArrow}
          </button>
          <button
          onClick={() => {setWeeks(0)}}
          >
            Today
          </button>
          <button
          onClick={() => {setWeeks(prev => prev+1)}}
          >
            {rightArrow}
          </button>
        </div>
        <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center"
        }}>
          <WeekTitles/>
        </div>
      </div>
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


export function WeekTitles(){
  const { weekStart } = useContext(CalendarContext)
  return(
    <>
      {
        LONG_DAY_NAMES.map((day, index) => {
          let today = new Date(weekStart)
          today.setDate(today.getDate() + index)

          return(
            <div key={index}>{setDateToUserView(today)}</div>
          )
        })
      }
    </>
  )
}