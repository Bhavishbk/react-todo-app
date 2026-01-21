import { useState, useEffect } from 'react'

function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')

  useEffect(() => {
    console.log("Todo app mounted")
  }, [])

  const addTodo = () => {
    if (!text.trim()) return
    setTodos([...todos, text])
    setText('')
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>React Todo App</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={addTodo} style={{ marginLeft: '10px' }}>
        Add
      </button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  )
}

export default App