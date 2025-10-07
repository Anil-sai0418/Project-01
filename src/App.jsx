import React, { useState } from 'react';
import Parent from './ui/parent';

function App() {
  const [message, setMessage] = useState("Hello World!");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{message}</h1>
      <button onClick={() => setMessage("Welcome to React!")}>
        Click Me!
      </button>
      {/* <Parent/> */}
    </div>
  );
}

export default App;