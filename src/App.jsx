import React from 'react';
import Home from "./components/Home";
import Forum from "./components/Forum";
import Cart from "./components/Cart";
import Small_card from "./components/Small_card";

import { BrowserRouter,Routes,Route } from 'react-router-dom'

const App = () => {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/'element={<Home />}/>
        <Route path='/forum'element={<Forum />}/>
        <Route path='/cart'element={<Cart />}/>
        <Route path='/small_card'element={<Small_card />}/>
        
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
