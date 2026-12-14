import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function StudentForm({ students, onAdd }) {
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name").trim();
    const id = data.get("id").trim();
    const course = data.get("course").trim();

    if (!name || !id || !course) {
      setError("Enter a name, student ID and course.");
      return;
    }
    if (students.some(student => student.id.toLowerCase() === id.toLowerCase())) {
      setError("This student ID is already in the roster.");
      form.elements.id.focus();
      return;
    }

    onAdd({ name, id, course });
    setError("");
    form.reset();
    form.elements.namedItem("name").focus();
  }

  return (
    <form onSubmit={handleSubmit} onChange={() => setError("")}>
      <h2>New student</h2>
      <label>Full name<input name="name" placeholder="e.g. Ana Cruz" required /></label>
      <label>Student ID<input name="id" placeholder="e.g. 2026-001" required /></label>
      <label>Course<input name="course" placeholder="e.g. Computer Science" required /></label>
      {error && <p role="alert">{error}</p>}
      <button className="add"><span aria-hidden="true">+</span> Add student</button>
    </form>
  );
}

function StudentDirectory({ students, onDelete, onClear }) {
  return (
    <section>
      <div className="toolbar">
        <h2>Directory <span aria-live="polite">{students.length}</span></h2>
        <button disabled={!students.length} onClick={onClear}>Clear all</button>
      </div>
      {students.length === 0 ? (
        <div className="empty">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="13" cy="11" r="5" />
            <path d="M4 26a9 9 0 0 1 18 0M22 7a5 5 0 0 1 0 9m2 2q5 2 5 8"/>
          </svg>
          <h3>No students yet</h3>
          <p>Add a student to start your roster.</p>
        </div>
      ) : (
        <ul>
          {students.map(student => (
            <li key={student.id}>
              <span className="initials" aria-hidden="true">
                {student.name.split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase()}
              </span>
              <div className="details">
                <strong>{student.name}</strong>
                <small>ID {student.id}</small>
              </div>
              <span className="course">{student.course}</span>
              <button onClick={() => onDelete(student.id)}
                aria-label={`Delete ${student.name}, ID ${student.id}`}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function App() {
  const [students, setStudents] = useState([]);

  function addStudent(student) {
    setStudents([...students, student]);
  }

  function deleteStudent(id) {
    setStudents(students.filter(student => student.id !== id));
  }

  function clearAll() {
    if (window.confirm("Delete all student records? This cannot be undone.")) {
      setStudents([]);
    }
  }

  return (
    <main>
      <header>
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 9Q10 5 2 7v18q8-2 14 2 6-4 14-2V7Q22 5 16 9v18M7 12l5 1m-5 4 5 1m8-5 5-1m-5 6 5-1"/>
        </svg>
        Classbook
      </header>
      <h1>Student roster</h1>
      <p>Records are kept until you refresh or close this page.</p>
      <div className="workspace">
        <StudentForm students={students} onAdd={addStudent} />
        <StudentDirectory students={students} onDelete={deleteStudent} onClear={clearAll} />
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
