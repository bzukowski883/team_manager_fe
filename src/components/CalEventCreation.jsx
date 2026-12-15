import "../styles/tokens.css"
import "../styles/mainComponent.css"
import "../styles/components.css"
import "../styles/calendar.css"
import { createCalendarEvent, updateCalendarEvent, deleteCalendarEvent } from "../services/calendarservices.js"
import { useEffect, useContext , useRef } from "react"
import { CalendarContext } from "../contexts/CalendarContext.jsx"
import { EditEventContext } from "../contexts/CreateEventContext.jsx"
import Draggable from "react-draggable";

export default function CreateEventBox({
  sizeX = 'fit-content', 
  sizeY = `fit-content`,
}) {
  const {viewEditEvent,
        setViewEditEvent,
        editingEventData,
        setEditingEventData,
        openEditor,
        closeEditor,
        resetEditor,
        handleDataChange,
        handleDateClick,
        handleEventSubmit} = useContext(EditEventContext)

  const nodeRef = useRef(null)

  return (
    <Draggable nodeRef={nodeRef} handle=".window-header">
      <div className="floating-container" style={{
        "--size-x":sizeX,
        "--size-y":sizeY,
        }}
        ref={nodeRef}>
        <div className="box-container">
            <div className="window-header">
            { editingEventData.id ? <h1>Edit Event</h1> : <h1>Create Event</h1> }<button onClick={() => closeEditor()} className="exitButtonCreateWindow">X</button>
            </div>
          <form onSubmit={handleEventSubmit} className="create-event-form">
            <input 
              id="title" 
              name="title"
              required 
              placeholder="Add Title" 
              className="create-event-form-item"
              onChange={handleDataChange}
              value={editingEventData.title}
            />
            <textarea 
              id="description"
              name="description" 
              placeholder="Add description" 
              className="create-event-form-item-description"
              onChange={handleDataChange}
              value={editingEventData.description}
            />
            <ColorChoices 
              name="color"
              onChange={handleDataChange} 
              style={{ "borderColor":editingEventData.color, }} 
              value={editingEventData.color}
            />
            <div className="create-event-form-item-row">
              <input name="startDate" type="date" required className="create-event-form-time" onChange={handleDataChange}  value={editingEventData.startDate}/>
              :
              <input name="startTime" type="time" required className="create-event-form-time" onChange={handleDataChange} value={editingEventData.startTime}/>
              to
              <input name="endTime" type="time" required className="create-event-form-time" onChange={handleDataChange} value={editingEventData.endTime}/>
            </div>
            {editingEventData.id == '' ? 
            <button id="create" type="submit" className="create-event-form-submit-button">+ Create event</button>
            :
            <>
              <button id="update" type="submit" className="create-event-form-submit-button">Update Event</button>
              <button id="delete" type="submit" className="create-event-form-submit-button">Remove Event</button>
            </>
            }
          </form>
        </div>
      </div>
    </Draggable>
  )
}

/** The color dropdown component for choosing event colors */
function ColorChoices({style, onChange, name, value}) {
  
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
    <select name={name} 
      onChange={onChange} 
      style={style} 
      className="create-event-form-color-dropdown" 
      defaultValue={value} 
      value={value}
    >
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