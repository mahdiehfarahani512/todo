import { useState } from "react";

import "./App.css";
import { useTodo } from "./store/useTodo";

function App() {
  
  const useTodo(
  
 )

  return (
    <>
      <div className="flex flex-col justify-center items-center p-17">
        <div className="flex flex-col justify-center  w-[560px] h-[238px] bg-white shadow-md gap-5 p-8">
          <h1 className="text-[#063251] text-[28px] font-bold self-center">
            Grocery Bud
          </h1>
          <form className="flex ">
            <input
              placeholder="e.g.bread"
              className=" bg-[#f1f5f8] w-full rounded-l-md p-1 "
            ></input>
            <button className="bg-[#a5d5f8] p-1 rounded-r-md ">submit</button>
          </form>
          <ul></ul>
        </div>
      </div>
    </>
  );
}

export default App;
