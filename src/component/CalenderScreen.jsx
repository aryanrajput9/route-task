import React from 'react'

function CalenderScreen() {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // July example (1–31)
    const dates = Array.from({ length: 31 }, (_, i) => i + 1);
    return (
        <div style={{ padding: "20px" }}>
            <h2>Calendar</h2>

            {/* Header */}
            <h3 style={{ textAlign: "center", margin: "10px 0" }}>
                July 2021
            </h3>

            {/* Days */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(7, 1fr)",
                    textAlign: "center",
                    fontWeight: "bold",
                    marginBottom: "10px",
                }}
            >
                {days.map((day) => (
                    <div key={day}>{day}</div>
                ))}
            </div>

            {/* Dates */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(7, 1fr)",
                    gap: "5px",
                }}
            >
                {dates.map((date) => (
                    <div
                        key={date}
                        style={{
                            border: "1px solid #ccc",
                            height: "80px",
                            padding: "5px",
                        }}
                    >
                        {date}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default CalenderScreen
