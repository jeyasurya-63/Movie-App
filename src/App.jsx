import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./assets/pages/Home";
import Watchlist from "./assets/pages/Watchlist";
import Navbar from "./assets/pages/Navbar";
import { WatchListProvider } from "./context/WatchListContext";

function App() {
  return (
    <>
      <WatchListProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Watchlist" element={<Watchlist />} />
          </Routes>
        </BrowserRouter>
      </WatchListProvider>
    </>
  );
}

export default App;
