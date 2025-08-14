import Main from './js/pages/main';
import { Routes, Route } from 'react-router-dom';
import Cart from './js/pages/cart';
import { NotFoundBlock } from './js/pages/NotFound';
import { MainLayouts } from './js/layots/MainLayouts';
import CardItem from './js/components/CardItem';
import React from 'react';
function App(){
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<MainLayouts />}>
          <Route path="" element={<Main />} />
          <Route path={'/cart'} element={<Cart />} />
          <Route path={'/pizza/:id'} element={<CardItem />} />
          <Route path={'*'} element={<NotFoundBlock />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
