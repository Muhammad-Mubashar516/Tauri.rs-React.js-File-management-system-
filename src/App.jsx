import FileExplorer from "./FileExplorer";
import Crud from "./Crud"; // Agar tum purana CRUD bhi dekhna chahte ho

function App() {
  return (
    <div className="container">
      <h1>Mubashar's Professional Suite</h1>
      
      {/* File System Feature */}
      <FileExplorer />

      {/* Purana CRUD Feature (Optional) */}
      {/* <Crud /> */}
    </div>
  );
}

export default App;