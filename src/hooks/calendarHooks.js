import { useEffect, useContext } from "react";
import { getCalendarEventsOnDay } from "../services/calendarservices";
import WSService from "../services/WebSocketService";

//this is the fetch for the db data
export function useCalendarSync(weekStart, setIsLoading, setEvents){


    //fetches all user data from the db
    useEffect(() => {
        
        console.log(weekStart)
        const fetchColumnEvents = async () => {

        let weekEnd = new Date(weekStart)
        weekEnd.setDate(weekEnd.getDate() + 7)

        setIsLoading(true);
        try {
            setEvents(await getCalendarEventsOnDay(weekStart, weekEnd))
            
        } catch (error) {
            console.error("Error fetching events:", error);
            
        } finally {
            setIsLoading(false);
        }
        };

        fetchColumnEvents();
    }, [weekStart]);


    //creates the event listeners for the calendar
    useEffect(() => {
        const handleEventCreated = (event) => {
        setEvents(prev => [
            ...prev,
            event
        ]);
    };

    const handleEventUpdated = (updatedEvent) => {
        console.log("updated Event: ", updatedEvent)
        setEvents(prev => 
            prev.map(event => event.id === updatedEvent.id
                ? updatedEvent
                : event
            )
        );
    };

    const handleEventDeleted = (deletedId) => {
        setEvents(prev =>
            prev.filter((event) => event.id !== deletedId.id)
        );
    };

    WSService.on(
        "calendarEventCreated",
        handleEventCreated
    );

    WSService.on(
        "calendarEventUpdated",
        handleEventUpdated
    );

    WSService.on(
        "calendarEventDeleted",
        handleEventDeleted
    );

    return () => {
        WSService.off(
            "calendarEventCreated",
            handleEventCreated
        )

        WSService.off(
            "calendarEventUpdated",
            handleEventUpdated
        )

        WSService.off(
            "calendarEventDeleted",
            handleEventDeleted
        )
    }
}, []);

        
//this chunk is code that runs when a new message created notification is passed by the server via ws
}