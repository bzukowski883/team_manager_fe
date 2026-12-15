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
  end_time,
  display_hour_scale,
  display_name
}) {
  const { openEditor } = useContext(EditEventContext)
  var y_position = start_time * display_hour_scale
  var y_size = length_time * display_hour_scale
  return(
    <div className="display-event" style={{
      backgroundColor: displayColor,
      top: `${y_position}px`,
      height: `calc(${y_size}px - var(--container-padding-sm) * 2)`, // the padding needs to be removed'
      }}
      onClick={(e) => {
        e.stopPropagation();
        openEditor(id);
      }} >
      <div className="calendar-item-title">{title}</div>
      <div className="calendar-item-description">{description}</div>
      <div className="calendar-itme-times">{start_time}-{end_time}</div>
      <div className="calendar-item-created">Created by:{display_name}</div>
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
        display_name={event.displayName}
        eventDay={eventDay}
        display_hour_scale={HOUR_SCALE_IN_PX}
      />
    )
  }