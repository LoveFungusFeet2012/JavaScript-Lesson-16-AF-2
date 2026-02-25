const now = new Date();

// Arrays for names
const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
];

// Get values
const dayName = days[now.getDay()];
const dateNumber = now.getDate();
const monthName = months[now.getMonth()];
const yearNumber = now.getFullYear();

// Display on page
document.getElementById("day").innerText = "Day: " + dayName;
document.getElementById("date").innerText = "Date: " + dateNumber;
document.getElementById("month").innerText = "Month: " + monthName;
document.getElementById("year").innerText = "Year: " + yearNumber;