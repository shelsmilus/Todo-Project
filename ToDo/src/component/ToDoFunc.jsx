
import { useState, useEffect } from 'react'
import deleteicon from '../assets/remove-icon.jpg';
import './Todostyle.css'

const ToDoFunc = () => {
    const [Todo, setTodo] = useState(() => {
        const savedtodos = localStorage.getItem('todo')
        return savedtodos ? JSON.parse(savedtodos) : [];
    })
    const [InputValue, setInputValue] = useState("")

    useEffect(() => {
        localStorage.setItem("todo", JSON.stringify(Todo))
    }, [Todo])
    
    const HandleTodos = (e) => {
        e.preventDefault()
        if (!InputValue || InputValue.trim() === "") return;
        setTodo((prevtodo) => ([...prevtodo, { text: InputValue, checked: false }]))
        setInputValue("")
    }

    const ToggleTodos = (index) => {
        setTodo((prevtodo) =>
            prevtodo.map((Todo, i) => i === index ? { ...Todo, checked: !Todo.checked } : Todo))
    }

    const Deletetodos = (index) => {
        setTodo((prevtodo) => prevtodo.filter((_,i) => i !== index))
    }
    
    return (
        <div className='container-todo'>
            <header className='todo-hearder'>
                <h1>ToDo-List</h1>
            </header>
            <hr />
            <form onSubmit={HandleTodos} className='todoform'>
                <input
                    type='text'
                    value={InputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder='Enter Text Here...'
                />
                <button type='submit'>Enter</button>
            </form>
            <div>
                {Todo.map((Todo, index) => {
                    return (
                        <div key={index}>
                            <div >
                                <hr style={{width: "100%"}}/>
                            </div>
                            <div className='todo-section'>
                                <input
                                    type='checkbox'
                                    onChange={() => ToggleTodos(index)}
                                    checked={Todo.checked}
                                />
                                <textarea className='todotext' >{Todo.text}</textarea>
                                <button onClick={() => Deletetodos(index)} className='todobtn'>
                                    <img src={deleteicon} alt={'delete'}/>
                                </button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default ToDoFunc