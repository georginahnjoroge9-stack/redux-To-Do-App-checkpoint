import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "../redux/actions";

function ListTask() {
  const tasks = useSelector((state) => state.tasks);
  const filter = useSelector((state) => state.filter);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((task) => {
    if (filter === "DONE") return task.isDone;
    if (filter === "NOT_DONE") return !task.isDone;
    return true;
  });

  return (
    <div>
      <h3>Filter</h3>
      <button onClick={() => dispatch(setFilter("ALL"))}>All</button>
      <button onClick={() => dispatch(setFilter("DONE"))}>Done</button>
      <button onClick={() => dispatch(setFilter("NOT_DONE"))}>Not Done</button>

      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default ListTask;

