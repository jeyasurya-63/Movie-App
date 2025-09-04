import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { WatchListContext } from "../../context/WatchListContext";

function Navbar() {
  const { watchlist } = useContext(WatchListContext);
  // console.log(watchlist)
  return (
    <nav className="bg-gray-900 p-4 text-white flex justify-between fixed w-full top-0 z-10">
      <Link className="text-xl font-bold" to="/">
        Movie App
      </Link>
      <Link className="text-xl" to="/Watchlist">
        Watchlist({watchlist.length})
      </Link>
    </nav>
  );
}

export default Navbar;
