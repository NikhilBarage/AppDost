// src/App.js
import React, { useState } from "react";
import NavBar1 from "./Componenets/NavBar1";
import NavBar2 from "./Componenets/NavBar2";
import News from "./Componenets/News";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <div className="App">
      <NavBar1 onSearch={handleSearch} />
      <NavBar2 />
      <div className="container mt-3">
        <News key={searchTerm} searchTerm={searchTerm} />
      </div>
    </div>
  );
}

export default App;
