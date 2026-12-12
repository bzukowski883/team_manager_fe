import { useMemo, useState, createContext } from "react";
import { useCalendarSync } from "../hooks/CalendarHooks";
import Calendar from "../components/Calender";

export const CalendarContext = createContext()

export function CalendarProvider({ children }) {
    const [curDateTime, setCurDateTime] = useState(new Date())
    const [events, setEvents] = useState([])
    const [isLoading, setIsLoading] = useState(true);
    const HOUR_SCALE_IN_PX = 50;
    const [weeks, setWeeks] = useState(0)
    const [weekStart, setWeekStart] = useState(() => {
        const start = new Date();
        start.setHours(0, 0, 0, 0);
        start.setDate(start.getDate() - start.getDay());
        return start;
    });
    const columnEvents = useMemo(() => {
        console.log("EVENTS: ",events)
        return Map.groupBy(
            events,
            ({ startDate }) => startDate
        );
    }, [events]);


    const MoveWeek = () => {
        let change = new Date(weekStart)
        change.setDate(change.getDate() + (weeks * 7))
        setWeekStart(change)
    }
    
    useCalendarSync(weekStart, setIsLoading, setEvents)

    return (
        <CalendarContext.Provider value={{
            weekStart,
            setWeekStart,
            curDateTime,
            setCurDateTime,
            events,
            setEvents,
            columnEvents,
            MoveWeek,
            HOUR_SCALE_IN_PX,
            isLoading
        }}>
        {children}
        </CalendarContext.Provider>
    );
}