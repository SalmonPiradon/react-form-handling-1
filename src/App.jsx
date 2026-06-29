import "./App.css";
import { useState } from "react";

function App() {
  const [greet,setGreet] = useState("New Greeting Message")
  const [msg,setMsg] = useState("")
  return (
    <div className="App">
      <div className="greeting-container">Greeting Message</div>
      <div className="input-container">
        <label htmlFor="greeting-message">{greet}</label>
        <input id="greeting-message" type="text" onChange={(e)=>setMsg(e.target.value)} />
      </div>

      <div className="buttons">
        <button onClick={() => setGreet(msg)}>Update text</button>
      </div>
    </div>
  );
}

export default App;
