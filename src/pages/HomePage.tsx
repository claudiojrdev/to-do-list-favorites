

import { useState } from "react";
import { type Task } from "../types/dataTypes";
import { useFavorites } from "../contexts/FavoritesContext";

export function HomePage() {
    const { addFavorite, removeFavorite, isFavorite } = useFavorites();

    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTaskTitle, setNewTaskTitle] = useState("");

    const handleAddTask = () => {
        const newTask: Task = {
            id: Date.now().toString(),
            title: newTaskTitle,
            isDone: false,
            isFavorite: false
        };
        setTasks([...tasks, newTask]);
        setNewTaskTitle("");
    };


    const handleToggleTask = (id: string) => {
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.id === id ? { ...task, isDone: !task.isDone } : task
            )
        );
    };


    const handleToggleFavorite = (task: Task) => {
        const ehFavorito = isFavorite(task.id);
        if (ehFavorito){
            removeFavorite(task.id);
            task.isFavorite = false
        }else{
            addFavorite(task);
            task.isFavorite = true
        }

    };

    return (
        <>
            <main>
            <h1>Minha Lista de Tarefas</h1>
                <div>
                <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Digite uma nova tarefa..."
                    />
                <button onClick={handleAddTask}>Adicionar</button>
                </div>

                <ul className="task-list">
                {tasks.map((task) => (
                    <li key={task.id} className={task.isDone ? 'done' : 'not-done'}>
                        <input type="checkbox" checked={task.isDone} onClick={() => handleToggleTask(task.id)} />
                        {task.title}
                    <button onClick={() => handleToggleFavorite(task)}>{task.isFavorite ? 'Desfavoritar' : 'Favoritar'}</button>
                    </li>
                ))}
                </ul>
            </main>
        </>
    )
}