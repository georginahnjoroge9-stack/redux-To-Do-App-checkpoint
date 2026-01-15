import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Redux ToDo App</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;
