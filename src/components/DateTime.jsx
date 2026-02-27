// ...existing code...
import React, { useState, useEffect } from "react";
import "./nav.scss";

const DateTime = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const capitalize = (s) =>
      s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

    const updateTime = () => {
      const now = new Date();
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      const dayName = capitalize(days[now.getDay()]);
      const monthName = capitalize(months[now.getMonth()]);
      const date = now.getDate();
      const hours = now.getHours() % 12 || 12;
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const ampm = now.getHours() >= 12 ? "PM" : "AM";

      const formattedTime = `${dayName} ${monthName} ${date} ${hours}:${minutes} ${ampm}`;
      setTime(formattedTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);

    return () => clearInterval(interval);
  }, []);

  return <div>{time}</div>;
};

export default DateTime;
