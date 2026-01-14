import { useState } from "react"


function App() {
    const [value,setValue] = useState(0)
    
    function handleClick() {
     setValue(value + 1)
    }

    function restart(){
      setValue(0)
    }
      

  return (
<div className="min-h-screen flex flex-col">
  
    <nav className="bg-blue-600 text-6xl text-amber-50 p-1.5">
      <h1 className="m-2 text-center">Clicker</h1>
    </nav>

    <div className="flex flex-col items-center justify-center flex-1">
      <p className="text-5xl text-amber-50 pb-3.5">{value}</p>

      <div className="flex gap-2.5">
        <button
          onClick={handleClick}
          className="bg-blue-600 p-1.5 rounded hover:bg-blue-500 text-amber-50"
        >
          Click me
        </button>

        <button
          onClick={restart}
          className="bg-red-700 p-1.5 rounded hover:bg-red-600 text-amber-50"
        >
          Restart
        </button>
      </div>
    </div>

</div>

  )
}

export default App