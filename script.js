const clockElement = document.getElementById("clock");
const cpuElement = document.getElementById("cpuTemp");
const gpuElement = document.getElementById("gpuTemp");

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

    let h = String(now.getHours()).padStart(2, "0");
    let m = String(now.getMinutes()).padStart(2, "0");
    let s = String(now.getSeconds()).padStart(2, "0");

    clockElement.textContent = `${h} : ${m} : ${s}`;
}

function updateTemperature(element, sensor) {
    const temperature = sensor && sensor.temperature;

    if (typeof temperature === "number" && Number.isFinite(temperature)) {
        element.textContent = `${Math.round(temperature)}°`;
    } else {
        element.textContent = "--°";
    }
}

/*
 * NZXT CAM Web Integration API.
 * CAM calls this callback approximately once per second.
 * Keep the NZXT-provided v1 object intact because it contains
 * the display's width, height, shape, and target FPS.
 */
window.nzxt = window.nzxt || {};
window.nzxt.v1 = window.nzxt.v1 || {};

const nzxtV1 = window.nzxt.v1;

// Use the actual display dimensions supplied by CAM when available.
if (typeof nzxtV1.width === "number" && typeof nzxtV1.height === "number") {
    document.documentElement.style.setProperty("--display-width", `${nzxtV1.width}px`);
    document.documentElement.style.setProperty("--display-height", `${nzxtV1.height}px`);
}

nzxtV1.onMonitoringDataUpdate = (data) => {
    const cpus = Array.isArray(data && data.cpus) ? data.cpus : [];
    const gpus = Array.isArray(data && data.gpus) ? data.gpus : [];

    updateTemperature(cpuElement, cpus[0]);
    updateTemperature(gpuElement, gpus[0]);
};

setInterval(updateClock, 1000);
updateClock();
