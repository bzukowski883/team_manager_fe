import "../styles/tokens.css"
import "../styles/mainComponent.css"
import "../styles/components.css"
import "../styles/calendar.css"
import { createCalendarEvent } from "../services/calendarservices"
import { useEffect, useState } from "react"

/** this is the floating and at some point draggable window that lets you create an event.
 * @param {string} [param0.posX='auto'] - The position from the left of the screen.
 * @param {string} [param0.posRight='100px'] - The position from the right of the screen.
 * @param {string} [param0.posY='100px'] - The position from the top of the screen.
 * @param {string} [param0.posBottom='auto'] - The position from the bottom of the screen.
 * @param {string} [param0.sizeX='fit-content'] - The horizontal size of the window.
 * @param {string} [param0.sizeY=`fit-content`] - The vertical size of the window.
*/
export default function CreateEventBox({
  posX: posLeft = 'auto',
  posRight = '100px',
  posY: posTop = '100px',
  posBottom = 'auto',
  sizeX = 'fit-content', 
  sizeY = `fit-content`,
}) {
  /** This is what stores the data for the new event. */
  const [newEventData, setNewEventData] = useState({
    title: '',
    description: '',
    color: "var(--color-blue)",
    startDate: new Date(),
    startTime: new Date(),
    // endDate: new Date(),
    endTime: new Date(),
  })

  /** run when the creat button is pressed. */
  async function handleEventSubmit(e) {
    e.preventDefault(); // Prevents the browser from reloading the page

    let response = await createCalendarEvent(newEventData)

    console.log(response)
  };

  /** Handels when any of the form values change and updates the new event data object. */ 
  const handelChange = (e) => {
    const { name, value } = e.target
    console.log(`handelChange[`, name, `]:`, value)
    setNewEventData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="floating-container" style={{
      "--position-right":posRight,
      "--position-left":posLeft,
      "--position-top":posTop,
      "--position-bottom":posBottom,
      "--size-x":sizeX,
      "--size-y":sizeY,
      }}>
      <div className="box-container">
        <form onSubmit={handleEventSubmit} className="create-event-form">
          <h1>Create Event</h1>
          <input 
            id="title" 
            name="title"
            required 
            placeholder="Add Title" 
            className="create-event-form-item"
            onChange={handelChange}
          />
          <textarea 
            id="description"
            name="description" 
            placeholder="Add description" 
            className="create-event-form-item-description"
            onChange={handelChange}
          />
          <ColorChoices 
            name="color"
            onChange={handelChange} 
            style={{ "borderColor":newEventData.color, }} 
          />
          <div className="create-event-form-item-row">
            <input name="startDate" type="date" required className="create-event-form-time" onChange={handelChange}/>
            :
            <input name="startTime" type="time" required className="create-event-form-time" onChange={handelChange}/>
            to
            <input name="endTime" type="time" required className="create-event-form-time" onChange={handelChange}/>
          </div>
          <button type="submit" className="create-event-form-submit-button">+ Create event</button>
        </form>
      </div>
    </div>
  )
}

/** The color dropdown component for choosing event colors */
function ColorChoices({style, onChange, name, }) {
  
  const options = [
    { value: "var(--color-blue)",       label: "Blue" },
    { value: "var(--color-gray)",       label: "Gray" },
    { value: "var(--color-red)",        label: "Red" },
    { value: "var(--color-green)",      label: "Green" },
    { value: "var(--color-purple)",     label: "Purple" },
    { value: "var(--color-yellow)",     label: "Yellow" },
    { value: "var(--color-orange)",     label: "Orange" },
    { value: "var(--color-lightgreen)", label: "Light Green" },
    { value: "var(--color-lavender)",   label: "Lavender" },
    { value: "var(--color-brown)",      label: "Brown" },
    { value: "var(--color-pink)",       label: "Pink" },
  ]

  return (
    <select name={name} onChange={onChange} style={style} className="create-event-form-color-dropdown">
      {options.map((colorOption) => (
        <option key={colorOption.label} value={colorOption.value} style={{ 
          color:colorOption.value
          // "background-color":colorOption.value
          }}>
          ● {colorOption.label}
        </option>
      ))}
    </select>
  )
}