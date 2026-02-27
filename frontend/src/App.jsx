import "./App.css";
import { useState, useEffect } from "react";
import { getStudents, createStudent, deleteStudentApi } from "./api/studentApi";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => { fetchStudents(); }, []);

  const fetchStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  const addStudent = async () => {
    if (!name.trim() || !email.trim() || !course.trim()) return;
    try {
      const newStudent = await createStudent({ name, email, course });
      setStudents([newStudent, ...students]);
      setName(""); setEmail(""); setCourse("");
    } catch (err) { setError(err.message); }
  };

  const deleteStudent = async (id) => {
    try {
      await deleteStudentApi(id);
      setStudents(students.filter(s => s._id !== id));
    } catch (err) { setError(err.message); }
  };

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div className="container">
      <h1>Student Registration</h1>

      <div className="input-group">
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Course" value={course} onChange={e => setCourse(e.target.value)} />
        <button onClick={addStudent}>Add Student</button>
      </div>

      <ul>
        {students.map(s => (
          <li key={s._id}>
            <span>{s.name} - {s.email} - {s.course}</span>
            <button onClick={() => deleteStudent(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;