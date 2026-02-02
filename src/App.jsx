import { Routes, Route } from "react-router-dom";

import { Sidebar } from "./Components/Sidebar";
import { Home } from "./Pages/Home";
import { Transaction } from "./Pages/Transaction";
import { Statistics } from "./Pages/Statistics";
import { Setting } from "./Pages/Setting";
import { Addnew } from "./Pages/Addnew";
import { Navbar } from "./Components/Navbar";
import Cards from "./Components/Cards";

function App() {
  return (
    <div className="flex flex-col md:flex-row h-screen w-full bg-gray-800 text-gray-100">

      {/* Sidebar for Desktop */}
      <div className="hidden md:flex h-screen flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        {/* Mobile Navbar */}
        <div className="md:hidden px-4 py-2">
          <Navbar />
        </div>

        {/* Desktop Navbar */}
        <div className="hidden md:block px-6 py-3">
          <Navbar />
        </div>


        {/* Cards Overview */}
        <div className="px-4 md:px-6 pt-2 md:pt-4">
          <Cards />
        </div>

        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-y-auto px-4 md:px-6 py-2">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/transaction" element={<Transaction />} />
            <Route path="/statictis" element={<Statistics />} />
            <Route path="/setting" element={<Setting />} />
            <Route path="/addnew" element={<Addnew />} />
          </Routes>
        </div>
      </div>

      {/* Mobile Footer Sidebar */}
      <div className="md:hidden">
        <Sidebar />
      </div>

    </div>
  );
}

export default App;
