import React from "react";
import UploadAudio from "./components/UploadAudio";
import './styles/App.css'; // keep if you want styles

function App() {
  return (
    <div className="App">
      {/*<h1>Lecture Audio Upload</h1>*/}
      <UploadAudio />
    </div>
  );
}

export default App;
