import axios from "axios"

export async function fetchCalendarEventsByDate(fromDate, toDate) {
    return await axios.get("/api/calendar")
}

export async function createCalendarEventAPI(data){
    return await axios.post("/api/calendar/create", data)
}

export async function updateCalendarEventAPI(data){
    return await axios.post("/api/calendar/update", data)
}

export async function deleteCalendarEventAPI(data){
    return await axios.post("/api/calendar/delete", {id: data})
}