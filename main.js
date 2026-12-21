"use strict";

const $ = id => document.getElementById(id);

let investigationActive = false;
let activityLogs = [];

const demo = {

    device: {
        manufacturer: "Realme",
        model: "Realme 3",
        android: "Android 10",
        connection: "SIMULATED",
        battery: "68%",
        security: "DEMO RECORD"
    },

    location: {
        status: "Not connected",
        coordinates: "Unavailable",
        accuracy: "Unavailable",
        updated: "No GPS connection"
    },

    calls: [
        {
            number: "+91 9000000001",
            type: "Incoming",
            date: "2026-12-18",
            duration: "04:32"
        },
        {
            number: "+91 9000000002",
            type: "Outgoing",
            date: "2026-12-18",
            duration: "02:15"
        },
        {
            number: "+91 9000000003",
            type: "Missed",
            date: "2026-12-19",
            duration: "00:00"
        },
        {
            number: "+91 9000000004",
            type: "Incoming",
            date: "2026-12-19",
            duration: "06:21"
        }
    ],

    apps: [
        { name: "WhatsApp", category: "Communication" },
        { name: "YouTube", category: "Entertainment" },
        { name: "Chrome", category: "Browser" },
        { name: "Instagram", category: "Social Media" },
        { name: "Google Maps", category: "Navigation" },
        { name: "Gmail", category: "Communication" },
        { name: "Settings", category: "System" }
    ],

    usage: [
        { name: "YouTube", time: 125, display: "2h 05m" },
        { name: "Instagram", time: 90, display: "1h 30m" },
        { name: "WhatsApp", time: 65, display: "1h 05m" },
        { name: "Chrome", time: 45, display: "45m" },
        { name: "Google Maps", time: 20, display: "20m" },
        { name: "Gmail", time: 15, display: "15m" }
    ]

};


// CLOCK

function updateClock() {

    $("clock").textContent =
        new Date().toLocaleTimeString("en-IN", {
            hour12: false
        });

}

setInterval(updateClock, 1000);
updateClock();


// NAVIGATION

document.querySelectorAll(".nav").forEach(button => {

    button.addEventListener("click", () => {

        showPage(button.dataset.page);

    });

});


function showPage(page) {

    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    document.querySelectorAll(".nav").forEach(button => {
        button.classList.remove("active");
    });

    $(page).classList.add("active");

    document.querySelector(
        `.nav[data-page="${page}"]`
    ).classList.add("active");

    const titles = {
        overview: "Command Centre",
        device: "Device Intelligence",
        location: "Location Intelligence",
        calls: "Call Intelligence",
        apps: "Application Intelligence",
        usage: "Usage Analytics",
        logs: "Security Logs"
    };

    $("pageTitle").textContent = titles[page];

}


// INVESTIGATION

$("initialize").addEventListener("click", startInvestigation);

$("phone").addEventListener("keydown", event => {

    if (event.key === "Enter") {
        startInvestigation();
    }

});


function startInvestigation() {

    const phone = $("phone").value.trim();

    const valid = /^\+?[0-9]{10,13}$/.test(phone);

    if (!valid) {

        $("message").textContent =
            "Enter a valid phone number.";

        return;

    }

    investigationActive = true;

    $("message").textContent =
        "Demonstration investigation initialized successfully.";

    $("message").style.color = "#35d69a";

    $("deviceCount").textContent = "01";

    $("locationStatus").textContent = "N/A";

    $("callCount").textContent = demo.calls.length;

    $("appCount").textContent = demo.apps.length;

    renderDevice();

    renderLocation();

    renderCalls();

    renderApps();

    renderUsage();

    addLog("Investigation initialized.");

    addLog("Demonstration device record loaded.");

    addLog("Location source unavailable.");

    addLog("Sample call records loaded.");

    addLog("Application inventory loaded.");

    renderLogs();

    renderActivity();

}


// DEVICE

function renderDevice() {

    $("deviceData").innerHTML = `

        <div class="panel-heading">
            <h3>DEVICE IDENTIFICATION</h3>
            <span>SIMULATED RECORD</span>
        </div>

        <table class="data-table">

            <tr>
                <td>Manufacturer</td>
                <td>${demo.device.manufacturer}</td>
            </tr>

            <tr>
                <td>Model</td>
                <td>${demo.device.model}</td>
            </tr>

            <tr>
                <td>Android Version</td>
                <td>${demo.device.android}</td>
            </tr>

            <tr>
                <td>Connection</td>
                <td>${demo.device.connection}</td>
            </tr>

            <tr>
                <td>Battery</td>
                <td>${demo.device.battery}</td>
            </tr>

            <tr>
                <td>Record Status</td>
                <td><span class="tag">DEMO RECORD</span></td>
            </tr>

        </table>

    `;

}


// LOCATION

function renderLocation() {

    $("locationData").innerHTML = `

        <table class="data-table">

            <tr>
                <td>GPS Status</td>
                <td>Not connected</td>
            </tr>

            <tr>
                <td>Coordinates</td>
                <td>Unavailable</td>
            </tr>

            <tr>
                <td>Accuracy</td>
                <td>Unavailable</td>
            </tr>

            <tr>
                <td>Last Update</td>
                <td>Not available</td>
            </tr>

        </table>

    `;

}


// CALL HISTORY

function renderCalls() {

    $("callData").innerHTML = `

        <table class="data-table">

            <thead>
                <tr>
                    <th>PHONE NUMBER</th>
                    <th>CALL TYPE</th>
                    <th>DATE</th>
                    <th>DURATION</th>
                </tr>
            </thead>

            <tbody>

                ${demo.calls.map(call => `

                    <tr>
                        <td>${call.number}</td>
                        <td>${call.type}</td>
                        <td>${call.date}</td>
                        <td>${call.duration}</td>
                    </tr>

                `).join("")}

            </tbody>

        </table>

    `;

}


// APPLICATION INVENTORY

function renderApps() {

    $("appData").innerHTML = `

        <table class="data-table">

            <thead>
                <tr>
                    <th>APPLICATION</th>
                    <th>CATEGORY</th>
                    <th>RECORD STATUS</th>
                </tr>
            </thead>

            <tbody>

                ${demo.apps.map(app => `

                    <tr>
                        <td>${app.name}</td>
                        <td>${app.category}</td>
                        <td><span class="tag">SAMPLE</span></td>
                    </tr>

                `).join("")}

            </tbody>

        </table>

    `;

}


// USAGE ANALYTICS

function renderUsage() {

    const maximum = Math.max(
        ...demo.usage.map(app => app.time)
    );

    $("usageData").innerHTML = `

        ${demo.usage.map(app => {

            const percentage =
                (app.time / maximum) * 100;

            return `

                <div class="app-row">

                    <div class="app-info">
                        <span>${app.name}</span>
                        <span>${app.display}</span>
                    </div>

                    <div class="bar">

                        <div
                            class="bar-fill"
                            style="width:${percentage}%"
                        ></div>

                    </div>

                </div>

            `;

        }).join("")}

        <p class="notice">
            All usage durations are illustrative sample data.
            Real usage analytics require previously authorized
            Android Usage Access.
        </p>

    `;

}


// SECURITY LOGS

function addLog(message) {

    activityLogs.unshift({

        message,

        time: new Date().toLocaleTimeString()

    });

}


function renderLogs() {

    $("logsData").innerHTML = activityLogs.length

        ? activityLogs.map(log => `

            <div class="log-entry">

                <strong>${log.message}</strong>

                <span>${log.time}</span>

            </div>

        `).join("")

        : `<div class="empty">No security events.</div>`;

}


function renderActivity() {

    $("activity").innerHTML = activityLogs.map(log => `

        <div class="log-entry">

            <strong>${log.message}</strong>

            <span>${log.time}</span>

        </div>

    `).join("");

}


// INITIAL STATE

renderLocation();