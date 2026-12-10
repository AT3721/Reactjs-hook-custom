import { useState, useEffect } from "react";

function getFormattedClock() {
    const dateInfo = new Date();
    const rawHours = dateInfo.getHours();

    let hour;
    if (rawHours === 0) {
        hour = 12;
    } else if (rawHours > 12) {
        hour = rawHours - 12;
    } else {
        hour = rawHours;
    }

    const formattedHour = hour < 10 ? "0" + hour : String(hour);
    const minutes =
        dateInfo.getMinutes() < 10
            ? "0" + dateInfo.getMinutes()
            : String(dateInfo.getMinutes());
    const seconds =
        dateInfo.getSeconds() < 10
            ? "0" + dateInfo.getSeconds()
            : String(dateInfo.getSeconds());

    const ampmValue = rawHours >= 12 ? "PM" : "AM";

    return {
        time: `${formattedHour}:${minutes}:${seconds}`,
        ampm: ampmValue,
    };
}

export default function useClock() {
    const [clock, setClock] = useState(() => getFormattedClock());

    useEffect(() => {
        const syncClock = () => {
            const next = getFormattedClock();
            setClock(next);
        };

        const timer = setInterval(syncClock, 1000);

        return () => clearInterval(timer);
    }, []);

    return [clock.time, clock.ampm];
}