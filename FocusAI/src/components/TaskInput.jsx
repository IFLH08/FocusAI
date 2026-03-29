import { useState } from "react";

function TaskInput({ addTask }) {
  const [text, setText] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = () => {
    if (!text || !date) {
        alert("Please enter both task and date.");    
        setText("");
        setDate("");
    } else {
        addTask(text, date);
        setText("");
        setDate("");
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="New task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        />
      <button onClick={handleSubmit}>Add</button>
    </div>
    
  );
}

export default TaskInput;