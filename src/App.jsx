import React, { useState } from "react";

function App() {
  const [data, setData] = useState([]);
  const [list, setList] = useState({ id: 0, task: "" });

  function handel(e) {
    e.preventDefault();
    let ID = Date.now();
    if (list.task) 
      setData([...data, { ...list, id: ID }]);
      setList({ id: 0, task: "" }); 
    
  }
  function remove(id){
    setData(data.filter((item)=> item.id!==id))
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <form onSubmit={handel} className="flex gap-2">
        <input
          onChange={(event) => setList({ ...list, task: event.target.value })} value={list.task} type="text" placeholder="Enter task" className="border px-3 py-2 rounded-md"
        />
        <button type="submit" className="bg-blue-600 text-white h-12 w-24 rounded-lg"
        >
          Add Task
        </button>
      </form>

      {data.length > 0 && (
        <div className="mt-6">
          {data.map((item) => (
            <h1 key={item.id} className="text-gray-700 h-10 px-1 m-3 border-2 rounded-lg flex gap-10 items-center justify-center">
              {item.task}
              <button onClick={()=>remove(item.id)} className="bg-red-900 rounded-lg px-2 py-1 text-white border-2"> Remove</button>
            </h1>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
