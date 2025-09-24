
import { useState } from 'react';
import { useFavorites } from '../contexts/FavoritesContext';
import { type Task } from '../types/dataTypes';

export function FavoritesPage() {
  const { removeFavorite, isFavorite, addFavorite } = useFavorites();

  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div>
        <h1 className='page-title'>Meus Favoritos</h1>
        <p>Você ainda não adicionou nenhum item aos favoritos.</p>
      </div>
    );
  }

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
        <h1 className='page-title'>Meus Favoritos</h1>
        <p>Lista de Tarefas Favoritas</p>
        <ul className="task-list">
          {favorites.map((task) => (
          <li key={task.id} className={task.isDone ? 'done' : 'not-done'}>
           {task.title}
          <button onClick={() => handleToggleFavorite(task)}>{task.isFavorite ? 'Desfavoritar' : 'Favoritar'}</button>
          </li>
        ))}
        </ul>
    </>
  );
}