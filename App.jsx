
import { useState } from "react";
import "./App.css";

function StudentCard(props) {

    const [status, setStatus] = useState("Absent");
    const [marks, setMarks] = useState(0);

    function changeStatus() {
        if (status === "Absent") {
            setStatus("Present");
        } else {
            setStatus("Absent");
        }
    }

    return (
        <div className="card">

            <h2>{props.name}</h2>

            <p>Roll No: {props.rollNo}</p>
            <p>Course: {props.course}</p>

            <p>
                Attendance:
                <span style={{ color: status === "Present" ? "green" : "red" }}>
                    {" "}{status}
                </span>
            </p>

            <button onClick={changeStatus}>
                Change Attendance
            </button>

            <h3>Marks: {marks}</h3>

            <button onClick={() => setMarks(marks + 1)}>
                +1
            </button>

            <button onClick={() => setMarks(Math.max(0, marks - 1))}>
                -1
            </button>

        </div>
    );
}

function App() {

    return (
        <div className="container">

            <h1>Student Attendance System</h1>

            <div className="student-list">

                <StudentCard name="Sneha" rollNo="101" course="MCA" />

                <StudentCard name="Rahul" rollNo="102" course="BCA" />

                <StudentCard name="Priya" rollNo="103" course="MCA" />

            </div>

        </div>
    );
}

export default App;
