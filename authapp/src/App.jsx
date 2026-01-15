import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Login from "./components/AuthComp";
import FileUpload from "./components/FileUploadQ2";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <Login /> */}
      <FileUpload/>
    </>
  );
}

export default App;
