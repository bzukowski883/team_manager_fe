import { useMemo, useState, createContext } from "react";
import { useCalendarSync } from "../hooks/CalendarHooks";
import Calendar from "../components/Calender";

export const CalendarContext = createContext()

export function CalendarProvider({ children }) {
    const [curDateTime, setCurDateTime] = useState(new Date())
    const [events, setEvents] = useState([])
    const [isLoading, setIsLoading] = useState(true);
    const HOUR_SCALE_IN_PX = 100;
    const [weeks, setWeeks] = useState(0);

    const weekStart = useMemo(() => {
        const start = new Date();

        start.setHours(0, 0, 0, 0);

        // Go to beginning of current week (Sunday)
        start.setDate(start.getDate() - start.getDay());

        // Apply week offset
        start.setDate(start.getDate() + (weeks * 7));

        return start;
    }, [weeks]);

    const columnEvents = useMemo(() => {
        return Map.groupBy(
            events,
            ({ startDate }) => startDate
        );
    }, [events]);
    
    useCalendarSync(weekStart, setIsLoading, setEvents)

    return (
        <CalendarContext.Provider value={{
            weekStart,
            curDateTime,
            setCurDateTime,
            events,
            setEvents,
            columnEvents,
            setWeeks,
            HOUR_SCALE_IN_PX,
            isLoading
        }}>
        {children}
        </CalendarContext.Provider>
    );
}