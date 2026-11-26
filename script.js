const dayElement = document.getElementById("day");
const clockElement = document.getElementById("clock");
const dateElement = document.getElementById("date");
const overlay = document.getElementById("idleOverlay");

const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];

function updateClock() {

    const now = new Date();

    const day = days[now.getDay()].toUpperCase();

    const month = months[now.getMonth()].toUpperCase();

    const date = now.getDate();

    const year = now.getFullYear();

    let h = String(now.getHours()).padStart(2, "0");
    let m = String(now.getMinutes()).padStart(2, "0");
    let s = String(now.getSeconds()).padStart(2, "0");

    dayElement.innerHTML = day;

    clockElement.innerHTML = `${h} : ${m} : ${s}`;

    dateElement.innerHTML = `${month} ${date}, ${year}`;
}

setInterval(updateClock, 1000);

updateClock();



/* -------------------------- */
/* AFK detection */
/* -------------------------- */

let idleTimeout;

const idleMinutes = 0.5;

function resetIdle() {

    overlay.style.opacity = 0;

    clearTimeout(idleTimeout);

    idleTimeout = setTimeout(() => {

        overlay.style.opacity = .65;

    }, idleMinutes * 60000);

}

window.addEventListener("mousemove", resetIdle);
window.addEventListener("keydown", resetIdle);
window.addEventListener("mousedown", resetIdle);

resetIdle();