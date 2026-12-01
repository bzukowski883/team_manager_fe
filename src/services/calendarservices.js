import { getExampleOne, fetchCalendarEventsByDate, createCalendarEventAPI } from "../api/calendar.js"

export async function getExampleZero(){
    let response = await getExampleOne()
    console.log(response);
    return response.data
}

export async function GetCalendarEventsOnDay(fromDate, toDate) {
    let response = await fetchCalendarEventsByDate(fromDate, toDate)
    console.log(`response:`, response.data);
    return response.data
}

/**
 * Asks API to return events
 * @param {object} data This is all calendar data
 * @returns {string} This is a confirmation or error code
 */
export async function createCalendarEvent(data){
    let confirmation = await createCalendarEventAPI(data)
    console.log(`response: `, confirmation)
    return confirmation
}
