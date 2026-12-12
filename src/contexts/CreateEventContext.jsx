import { useEffect, useState, createContext, useContext } from "react";
import { CalendarContext } from "./CalendarContext";
import { setDateToFormat } from "../utils/dateTimeUtils";
import { createCalendarEvent } from "../services/calendarservices";
import { updateCalendarEvent } from "../services/calendarservices";
import { deleteCalendarEvent } from "../services/calendarservices";

export const EditEventContext = createContext();

export function EditEventProvider({ children }){
    const Calendar = useContext(CalendarContext);
    const [viewEditEvent, setViewEditEvent] = useState(false)
    const [editingEventData, setEditingEventData] = useState({
    id: '',
    title: '',
    description: '',
    color: "var(--color-blue)",
    startDate: '',
    startTime: '',
    // endDate: '',
    endTime: '',
    })

    const editEvent = (id) => {
      let event = Calendar.events.find( event => event.id === id)

      setEditingEventData({
        id: id,
        title: event.title,
        description: event.description,
        color: event.color,
        startDate: event.startDate,
        startTime: event.startTime,
        endTime: event.endTime,
      })
    }

    function openEditor(event = null) {
        console.log("openEditor arg:", event)
        console.log("type:", typeof event)
        resetEditor()
        if(event){
          editEvent(event.id)
        }
        setViewEditEvent(true)
    }

    const closeEditor = () => {
        setViewEditEvent(false)
        resetEditor()
    }

    const resetEditor = () => {
    setEditingEventData({
    id: "",
    title: "",
    description: "",
    startDate: "",
    startTime: "",
    endTime: "",
    color: "var(--color-blue)"
    });
  };
  
  const handleDataChange = (e) => {
      const { name, value } = e.target
      console.log(`handleChange[`, name, `]:`, value)
      setEditingEventData((prev) => ({
      ...prev,
      [name]: value
      }));
  };

  const handleDateClick = (date) => {
      openEditor()
      setEditingEventData((prev) => ({
      ...prev,
      startDate: date
      }));
      console.log(editingEventData)
  };

  async function handleEventSubmit(e) {
    e.preventDefault(); // Prevent the browser from reloading the page
    console.log(editingEventData)
    setViewEditEvent(false)
    let response;
    switch (e.nativeEvent.submitter.id){
      case "create":
        response = await createCalendarEvent(editingEventData)
        break;
      case "update":
        response = await updateCalendarEvent(editingEventData)
        break;
      case "delete":
        console.log(`ID! ${editingEventData.id}`)
        response = await deleteCalendarEvent(editingEventData.id)
        break;
    }

    console.log(response)
  };

  return (
    <EditEventContext.Provider
      value={{
        viewEditEvent,
        setViewEditEvent,
        editingEventData,
        setEditingEventData,
        openEditor,
        editEvent,
        closeEditor,
        resetEditor,
        handleDataChange,
        handleDateClick,
        handleEventSubmit,
      }}
    >
      {children}
    </EditEventContext.Provider>
  );
}