import React from 'react'

function TaskScreen() {
    return (
        <div style={{ padding: "20px" }}>

            <h2>Tasks</h2>

            <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>

                {/* Backlog */}
                <div style={{ flex: 1, border: "1px solid #ccc", padding: "10px" }}>
                    <h3>Backlog</h3>

                    <div style={{ border: "1px solid #ddd", padding: "10px", marginTop: "10px" }}>
                        Task 1
                        <br />
                        <button>View</button>
                    </div>

                    <div style={{ border: "1px solid #ddd", padding: "10px", marginTop: "10px" }}>
                        Task 2
                        <br />
                        <button>View</button>
                    </div>
                </div>

                {/* In Progress */}
                <div style={{ flex: 1, border: "1px solid #ccc", padding: "10px" }}>
                    <h3>In Progress</h3>

                    <div style={{ border: "1px solid #ddd", padding: "10px", marginTop: "10px" }}>
                        Task 3
                        <br />
                        <button>View</button>
                    </div>
                </div>

                {/* Completed */}
                <div style={{ flex: 1, border: "1px solid #ccc", padding: "10px" }}>
                    <h3>Completed</h3>

                    <div style={{ border: "1px solid #ddd", padding: "10px", marginTop: "10px" }}>
                        Task 4
                        <br />
                        <button>View</button>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default TaskScreen
