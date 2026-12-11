import { useContext } from "react";
import { calcDuration, timeStringToHours } from "../utils/dateTimeUtils";
import { EditEventContext } from "../contexts/CreateEventContext";

export function EventContent({
  id,
  title,
  description,
  displayColor,
  start_time,
  length_time,
  display_hour_scale,
}) {
  const { editEvent } = useContext(EditEventContext)
  var y_position = start_time * display_hour_scale
  var y_size = length_time * display_hour_scale
  return(
    <div className="display-event" style={{
      backgroundColor: displayColor,
      top: `${y_position}px`,
      height: `calc(${y_size}px - var(--container-padding-sm) * 2)`, // the padding needs to be removed'
      }}
      onClick={ () => editEvent(id)} >
      <div className="calendar-item-title">{title}</div>
      <div className="calendar-item-description">{description}</div>
    </div>
  )

}

export default function DisplayEvent({
  event,
  eventDay,
  HOUR_SCALE_IN_PX
}) {
  let startTime = timeStringToHours(event.startTime)
  let timeLength = calcDuration(event.startTime, event.endTime)
    return(
      <EventContent
        id = {event.id}
        title={event.title}
        description={event.description}
        displayColor={event.color}
        start_time={startTime}
        length_time={timeLength}
        eventDay={eventDay}
        display_hour_scale={HOUR_SCALE_IN_PX}
      />
    )
  }