import "../styles/tokens.css"
import "../styles/mainComponent.css"
import "../styles/components.css"
import "../styles/calendar.css"
import { GetCalendarEventsOnDay} from "../services/calendarservices.js"
import { useEffect, useState } from "react"
import WSService from "../services/WebSocketService.js"
import Sidebar from "./Sidebar";
import CreateEventBox from "./CalEventCreation.jsx"

/** The calendar page */
export default function Calendar() {
  // the vertical zoom value / how far apart are each hour on each column 
  const HOUR_SCALE_IN_PX = 50;
  const NUM_OF_COLUMNS = 7;

  const [curDateTime, setCurDateTime] = useState(new Date())
  const [events, setEvents] = useState([])

  //this chunk is code that runs when a new message created notification is passed by the server via ws
  useEffect(() => {

    const handleEventCreated = (event) => {
      console.log("THIS IS INSIDE OF EMIT", event)
      setEvents(prev => [
          ...prev,
          event
      ]);
      //we now need to rerender the page, however this cannot happen as far as I can see with the current setup, so I will need you to rework
      //your code a bit to follow abstraction logic. Fetching should never be hardcoded to be grouped with the way it is used!
      //ALSO COMMENT YOUR FUNCTIONS PLEASE!!!!
      //i have no clue what these do
    };

    WSService.on(
        "calendarEventCreated",
        handleEventCreated
    );

  }, []);

  return (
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
      <CalendarWeekDisplay curDateTime={curDateTime} numOfColumns={NUM_OF_COLUMNS} HOUR_SCALE_IN_PX={HOUR_SCALE_IN_PX} events={events} setEvents={setEvents}/>
      <CreateEventBox sizeX="500px"/>
    </div>
  )
}


/** This is the component responcible for the placement logic
 * @param {Date} [curDateTime=new Date()] - The current date and time.
 * @param {number} [numOfColumns=7] - The number of days to be displayed.
 * @param {*} HOUR_SCALE_IN_PX - The converter from number of hours to pixels.
 * @param {*} events - the getter for events
 * @param {*} setEvents - the setter for events
*/
function CalendarWeekDisplay({
  curDateTime = new Date(), 
  numOfColumns = 7,
  HOUR_SCALE_IN_PX,
  events,
  setEvents
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [timeChunk, sentTimeChunk] = useState(0)

  console.log("events to deconstruct!:", events)
  const columnEvents = Map.groupBy(events, ({startDate}) => new Date(startDate).toDateString())
  const columnSize = ( 1 / numOfColumns ) * 100;

  let monthDay = curDateTime.getDate()
  let weekDay = curDateTime.getDay()
  /** used to convert the day of the week from a number to text. */ 
  let longDayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

  /** the current day at time 00:00:00.00 */
  let curDay = new Date();
  curDay.setHours(0, 0, 0, 0)

  let weekStart = new Date(curDay)
  weekStart.setDate(weekStart.getDate() - weekStart.getDay())
  
  // 
  useEffect(() => {
    const fetchColumnEvents = async () => {

      weekStart.setDate(weekStart.getDate() + timeChunk*7)
      let weekEnd = new Date(weekStart)
      weekEnd.setDate(weekEnd.getDate() + 7)

      setIsLoading(true);
      try {
        setEvents(await GetCalendarEventsOnDay(weekStart, weekEnd))
        
      } catch (error) {
        console.error("Error fetching events:", error);
        
      } finally {
        setIsLoading(false);
      }
    };

    fetchColumnEvents();
  }, [timeChunk]);

  /** This is used to convert an event from a JSON object to a react component that can be drawn to the screen. */
  function DisplayJsonEvent(eventAsJson) {
    //TODO: make this support multi-day spanning events
    eventAsJson = eventAsJson.eventAsJson;

    let startTime = timeStringToHours(eventAsJson.startTime)
    let endTime = timeStringToHours(eventAsJson.endTime)

    let timeLength = Math.abs(endTime - startTime)

    if (startTime > endTime) {
      let foo = startTime;
      startTime = endTime;
      endTime = foo;
    }
    // prints like to avoid stringifying the JSON event so that it can be collapsed in the browser console.
    console.log("THIS IS THE EVENT THAT IS BEING POSTED:", eventAsJson)
    return(
      <DisplayEvent
        key = {eventAsJson.id}
        title={eventAsJson.title}
        description={eventAsJson.description}
        displayColor={eventAsJson.color}
        start_time={startTime}
        length_time={timeLength}
        display_hour_scale={HOUR_SCALE_IN_PX}
      />
    )
  }
  console.log(columnEvents)
  console.log(weekStart.toDateString())
  return (
    <div className="calendar-display">
      <CalendarDisplayColumns style={{ "--column-size": `${columnSize}%`, "--hour-size":`${HOUR_SCALE_IN_PX}px` }}>
        {longDayNames.map((day, index) => {
          let dayInLoop = new Date(weekStart)
          dayInLoop.setDate( weekStart.getDate() + index )
          

          return (
            <DisplayEventColumn key={dayInLoop.getDate()} day_name={day}>
              {isLoading ? (
                <h1>loading</h1>
              ):(
                (columnEvents.get(dayInLoop.toDateString()) ?? []).map((columnEvent) => {
                  return(
                    <DisplayJsonEvent eventAsJson={columnEvent}/>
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

/** The container that stores a horizontal row of the vertical ``DisplayEventColumn``s.
 * - This is the horizontal axis.
 * * This has no placement logic on its own.
 */
function CalendarDisplayColumns({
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

function timeStringToHours(timeString) {
  const [hours, minutes] = timeString.split(":").map(Number);
  return hours + minutes / 60;
}
/** The verticle column that represents a single day. 
 * - This is the vertical axis.
 * * This has no placement logic on its own.
 * 
 * @param {string} [day_name="Day"] - The name of the day to be displayed at the top of the column.
*/
function DisplayEventColumn({
  day_name = "Day",
  children, style}) {
  return(
    <div className="display-event-column" style={style}>
      <div className="display-column-day-title">
        <div className="text-subtitle">{day_name}</div>
      </div>
      {children}
    </div>
  )
}

/** The visual component that represents an indevidual calendar event.
 * @param {string} [title="event title"] - The title of the event.
 * @param {string} [displayColor="var(--color-blue)"] - The color of the event.
 * @param {string} [description="desc"] - The description of the event.
 * @param {number} [display_hour_scale=1] - The converter from number of hours to pixels.
 * @param {number} [start_time=0] - The time in hours that the event starts. range: (0 - 24).
 * @param {number} [length_time=1] - The length of time in hours that the event lasts.
*/
function DisplayEvent({
  title = "event title", 
  displayColor = "var(--color-blue)", 
  description = "desc", 
  display_hour_scale = 1,
  start_time = 0, 
  length_time = 1,
}) {
  var y_position = start_time * display_hour_scale
  var y_size = length_time * display_hour_scale
  let displayColor1 = "var(--color-blue)"
  return(
    <div className="display-event" style={{
      backgroundColor: displayColor,
      top: `${y_position}px`,
      height: `calc(${y_size}px - var(--container-padding-sm) * 2)`, // the padding needs to be removed
      }}>
      <div className="calendar-item-title">{title}</div>
      <div className="calendar-item-description">{description}</div>
    </div>
  )

}
