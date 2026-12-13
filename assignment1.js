const date = new Date();

const SLOffset = (5 * 60 + 30) * 60000; //Converted to milliseconds
const SLDate = new Date(date.getTime() + SLOffset) //The offset is converted to milliseconds since the date object works with milliseconds when using timestamps.

const NYOffset = (5 * 60) * 60000;
const NYDate = new Date(date.getTime() - NYOffset)

function TimeZoneConvert(time) {
    time = new Intl.DateTimeFormat("en-US", {
        timeZone: 'America/New_York',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false //Use the 24-hour clock and not the 12-hour clock
    }).format(date)

    return time; 
}

console.log("Input:", '"' + `${SLDate.getUTCHours().toString().padStart(2, "0")}:${SLDate.getUTCMinutes().toString().padStart(2, "0")}` + '"');

if (SLDate.getUTCDate() !== NYDate.getUTCDate()) {
    console.log("Output:", '"' + TimeZoneConvert() + " (previous day)" + '"');
} else {
    console.log("Output:", '"' + TimeZoneConvert() + '"');
}

