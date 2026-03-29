import { useState } from "react";
import TaskInput from "../components/TaskInput";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const addTask = (text,date) => {
    const newTask = {
      id: Date.now(),
      text,
      date,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  };

  return (
    <div>
      <h2>My Tasks</h2>

      <TaskInput addTask={addTask} />

      {tasks.map((task) => (
        <p key={task.id}>{task.text} - {task.date}</p>
      ))}
    </div>
  );
}

export default Dashboard;