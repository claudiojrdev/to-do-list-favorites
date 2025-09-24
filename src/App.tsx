import { useState } from 'react'
import { NavBar } from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'

import { HomePage  } from './pages/HomePage'
import { FavoritesPage } from './pages/FavoritesPage'

import { FavoritesProvider } from './contexts/FavoritesContext'

function App() {

  return (
    <>
      <FavoritesProvider>
        <NavBar />
        <main>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/favorites' element={<FavoritesPage />} />
          </Routes>
        </main>
        </FavoritesProvider>
    </>
  )
}

export default App
