import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
export default function Todolist(){
    let [tasks, setTask] = useState([{task:"simple task", id: uuidv4()}]);
    let [newtask, setNewTask] = useState("");

    let addnewTask = () => {
        setTask((prevtasks) => {
            return [...prevtasks, { task: newtask, id: uuidv4() }];
        });
        setNewTask("");

    };

    let updateTaskvalue = (event) => {
        setNewTask(event.target.value);
    };

    let deleteTask = (id) => {
        setTask((prevtasks) => {
            return prevtasks.filter((task) => task.id !== id);
        })};

    let upperCaseAll = () => {
        setTask((prevtasks) => {
            return prevtasks.map((task) => {
                return { ...task, task: task.task.toUpperCase() };
            });
        });
    }
    let markAsCompleted = (id) => {
        setTask((prevtasks) => {
            return prevtasks.map((task) => {
                if (task.id === id) {
                    return { ...task, completed: !task.completed };
                }
                return task;
            });
        });
    };

    return(<div>
        <input type="text" placeholder='Enter your task' value={newtask} onChange={updateTaskvalue}/>&nbsp;&nbsp;
        <button onClick={addnewTask}>Add Task</button>
        <br /><br /><br />

        <hr></hr>
        <h4>Tasks Todo</h4>
        <ul>
            {tasks.map((item) => (
                 <li key={item.id}>
                 <span style={item.completed? {textDecorationLine:"line-through"}:{}}>{item.task}</span>
                 &nbsp;&nbsp;&nbsp;
                 <button onClick={() => deleteTask(item.id)}>Delete</button>
                    &nbsp;&nbsp;&nbsp;
                    <button onClick={() => markAsCompleted(item.id)}>{item.completed ? "Mark as Incomplete" : "Mark as Completed"}</button>
                    <br></br><br></br>
                 </li>
            ))}
        </ul>

        <br /><br /><br />
        <button onClick={upperCaseAll}>Uppercase All Tasks</button>
    </div>

);
}