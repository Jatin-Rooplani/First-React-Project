import { useState } from "react";

function App() {
  const [color, setColor] = useState("olive");

  return (
    <div
      className="w-full h-screen duration-200"
      style={{ backgroundColor: color }}
    >

      <div className="fixed w-full flex justify-center flex-wrap bottom-12 px-2">
        <div className="flex flex-wrap justify-center gap-3 bg-white px-2 py-3 rounded-3xl">
          <button 
            onClick={() => setColor("red")}
          className="px-4 py-1 rounded-full outline-none text-white shadow-lg"
          style={{ backgroundColor: "red" }}
          >Red</button>
          <button 
            onClick={() => setColor("green")}
          className="px-4 py-1 rounded-full outline-none text-white shadow-lg"
          style={{ backgroundColor: "green" }}
          >Green</button>
          <button 
            onClick={() => setColor("blue")}
          className="px-4 py-1 rounded-full outline-none text-white shadow-lg"
          style={{ backgroundColor: "blue" }}
          >blue</button>
          <button 
            onClick={() => setColor("olive")}
          className="px-4 py-1 rounded-full outline-none text-white shadow-lg"
          style={{ backgroundColor: "olive" }}
          >Olive</button>
          <button 
            onClick={() => setColor("grey")}
          className="px-4 py-1 rounded-full outline-none text-white shadow-lg"
          style={{ backgroundColor: "grey" }}
          >Grey</button>
          <button 
            onClick={() => setColor("yellow")}
          className="px-4 py-1 rounded-full outline-none text-black shadow-lg"
          style={{ backgroundColor: "yellow" }}
          >Yellow</button>
          <button 
            onClick={() => setColor("pink")}
          className="px-4 py-1 rounded-full outline-none text-black shadow-lg"
          style={{ backgroundColor: "pink" }}
          >Pink</button>
          <button 
            onClick={() => setColor("purple")}
          className="px-4 py-1 rounded-full outline-none text-white shadow-lg"
          style={{ backgroundColor: "purple" }}
          >Purple</button>
          <button 
            onClick={() => setColor("lavender")}
          className="px-4 py-1 rounded-full outline-none text-black shadow-lg"
          style={{ backgroundColor: "lavender" }}
          >Lavender</button>
          <button 
            onClick={() => setColor("white")}
          className="px-4 py-1 rounded-full outline-none text-black shadow-lg"
          style={{ backgroundColor: "white" }}
          >White</button>
          <button 
            onClick={() => setColor("black")}
            className="px-4 py-1 rounded-full outline-none text-white shadow-lg"
          style={{ backgroundColor: "black" }}
          >black</button>
        </div>
      </div>
    </div>
  );
}

export default App;