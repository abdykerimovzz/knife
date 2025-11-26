// import React from 'react'
import React, { JSX, useEffect, useState } from 'react'
import './Todo.css'

type Todo = {
    id: string;
    text: string;
    completed: boolean;
}

const STORAGE_KEY = 'todo-list:v1'

export default function TodoList(): JSX.Element {

    const [todos, setTodos] = useState<Todo[]>(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY)
            if (!raw) return []
            return JSON.parse(raw) as Todo[]
        } catch {
            return []
        }

    })


    const [newText, setNewText] = useState('')

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    }, [todos])

    function addTodo(e: React.FormEvent) {
        if (newText.trim() === '') return
        e.preventDefault()
        setTodos((prev) => [
            ...prev,
            {
                id: crypto.randomUUID(),
                text: newText,
                completed: false,
            }
        ])
        setNewText('')
    }


    function toggleCompleted(id: string) {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        )
    }

    function deleteTodo(id: string) {
        setTodos((prev) => prev.filter((todo) => todo.id !== id))
    }

    const remaining = todos.filter((todo) => !todo.completed).length

    return (
        <div className="todo-container">
            <header className="todo-header">
                <h2>My Todo List</h2>
                <div className="count">Remaining: {remaining}</div>
            </header>

            <form className="todo-input-wrap" onSubmit={addTodo}>
                <input
                    className="todo-input"
                    placeholder="Add a new todo..."
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                />
                <button type="submit" className="btn">Add</button>
            </form>

            {todos.length === 0 ? (
                <div className="empty">No items yet — add your first todo!</div>
            ) : (
                <ul className="todo-list">
                    {todos.map((todo) => (
                        <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                            <div className="meta">
                                <input type="checkbox" checked={todo.completed} onChange={() => toggleCompleted(todo.id)} />
                                <div className="todo-label">{todo.text}</div>
                            </div>
                            <div>
                                <button className="btn delete" onClick={() => deleteTodo(todo.id)}>Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
