import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PokemonProvider } from './context/PokemonContext';
import Navbar from './components/Navbar';
import ListView from './components/ListView';
import GalleryView from './components/GalleryView';
import DetailView from './components/DetailView';
import './App.css';

function App() {
  return (
    <BrowserRouter basename="/mp2">
      <PokemonProvider>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<ListView />} />
            <Route path="/gallery" element={<GalleryView />} />
            <Route path="/detail/:id" element={<DetailView />} />
          </Routes>
        </div>
      </PokemonProvider>
    </BrowserRouter>
  );
}

export default App;
