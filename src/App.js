import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./Components/Header";
import Prolistscreen from "./Components/Prolistscreen";
import Add from "./Components/Add";
import Login from "./Components/Login";
function App() {
  const location = useLocation();
  const hideHeaderPaths = ["/", "/login"];
  const showHeader = !hideHeaderPaths.includes(location.pathname);

  return (
    <>
      {showHeader && <Header />}
      <main style={{ paddingTop: showHeader ? 70 : 0 }}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/prolist" element={<Prolistscreen />} />
          <Route path="/add" element={<Add />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
