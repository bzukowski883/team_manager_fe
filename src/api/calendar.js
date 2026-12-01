import axios from "axios"
import debugGetEvents from "./debugCalendarApiSim"

export async function getExampleOne() {
    return await axios.get("/api/calendar/example");
}

export async function fetchCalendarEventsByDate(fromDate, toDate) {
    return await axios.get("/api/calendar")
}

export async function createCalendarEventAPI(data){
    return await axios.post("/api/calendar/create", data)
}