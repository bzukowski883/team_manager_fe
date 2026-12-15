export function timeStringToHours(timeString) {
  const [hours, minutes] = timeString.split(":").map(Number);
  return hours + minutes / 60;
}

export function setDateToFormat(date){
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
}

export function setDateToUserView(date){
  return `${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")}/${date.getFullYear()}`
}

export const LONG_DAY_NAMES = 
    [
        "Sunday", 
        "Monday", 
        "Tuesday", 
        "Wednesday", 
        "Thursday", 
        "Friday", 
        "Saturday"
    ]

export function calcDuration(startTime, endTime){
    let startTimeNumeric = timeStringToHours(startTime)
    let endTimeNumeric = timeStringToHours(endTime)

    if (startTimeNumeric > endTimeNumeric) {
    let foo = startTimeNumeric;
    startTimeNumeric = endTimeNumeric;
    endTimeNumeric = foo;
    }

    return(endTimeNumeric - startTimeNumeric)
}