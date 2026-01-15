import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/actions";
import { useState } from "react";

function Task({ task }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [newText, setNewText] = useState(task.description);

  const saveEdit = () => {
    dispatch(editTask(task.id, newText));
    setEditing(false);
  };

  return (
    <div style={{ margin: "10px" }}>
      {editing ? (
        <>
          <input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button onClick={saveEdit}>Save</button>
        </>
      ) : (
        <>
          <span
            style={{ textDecoration: task.isDone ? "line-through" : "none" }}
          >
            {task.description}
          </span>

          <button onClick={() => dispatch(toggleTask(task.id))}>
            {task.isDone ? "Undo" : "Done"}
          </button>

          <button onClick={() => setEditing(true)}>Edit</button>
        </>
      )}
    </div>
  );
}

export default Task;
