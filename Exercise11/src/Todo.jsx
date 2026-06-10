import { useState } from 'react'

export default function Todo() {
  const [items, setItems] = useState([])
  const [text, setText] = useState('')

  function addItem(e) {
    e?.preventDefault?.()
    const value = text.trim()
    if (!value) return
    setItems((s) => [...s, { id: Date.now(), text: value }])
    setText('')
  }

  function deleteItem(id) {
    setItems((s) => s.filter((it) => it.id !== id))
  }

  return (
    <div className="todo">
      <h2>List of Items</h2>
      <form className="todo-form" onSubmit={addItem}>
        <input
          aria-label="item"
          placeholder="Add item"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add List</button>
      </form>

      <ul className="todo-list">
        {items.length === 0 && <li className="empty">No items</li>}
        {items.map((it) => (
          <li key={it.id}>
            <span>{it.text}</span>
            <button className="delete" onClick={() => deleteItem(it.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
