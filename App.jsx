
import React, { useState } from "react";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [marks, setMarks] = useState("");

  function addStudent() {

    if(name === "" || course === "" || marks === ""){
      alert("Fill all fields");
      return;
    }

    const newStudent = {
      name: name,
      course: course,
      marks: marks
    };

    setStudents([...students, newStudent]);

    setName("");
    setCourse("");
    setMarks("");
  }

  function deleteStudent(index) {
    const newList = students.filter((s, i) => i !== index);
    setStudents(newList);
  }

  return (
    <div>
      <h2>Students Dashboard</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      <button onClick={addStudent}>Add</button>

      <ul>
        {students.map((s, index) => (
          <li key={index}>
            {s.name} - {s.course} - {s.marks}
            <button onClick={() => deleteStudent(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
