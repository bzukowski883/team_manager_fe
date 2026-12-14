import { fetchCalendarEventsByDate, createCalendarEventAPI, updateCalendarEventAPI, deleteCalendarEventAPI } from "../api/calendar.js"

/**
 * takes two date objects and retrieves all events between those days
 * @param {object} fromDate 
 * @param {object} toDate 
 * @returns 
 */
export async function getCalendarEventsOnDay(fromDate, toDate) {
    let response = await fetchCalendarEventsByDate({fromDate, toDate})
    return response.data
}

/**
 * Asks API to return events
 * @param {object} data This is all calendar data
 * @returns {string} This is a confirmation or error code
 */
export async function createCalendarEvent(data){
    delete data.id
    let confirmation = await createCalendarEventAPI(data)
    return confirmation
}


/**
 * Asks API to return events
 * @param {object} data This is all calendar data
 * @returns {string} This is a confirmation or error code
 */
export async function updateCalendarEvent(data){
    let confirmation = await updateCalendarEventAPI(data)
    return confirmation
}


/**
 * Asks API to return events
 * @param {object} data This is the ID of the element you wish to delete
 * @returns {string} This is a confirmation or error code
 */
export async function deleteCalendarEvent(data){
    let confirmation = await deleteCalendarEventAPI(data)
    return confirmation
}