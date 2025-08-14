import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './scss/app.scss';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store';

import App from './App' ;
const elem = document.getElementById('root')

if(elem){
  const root = ReactDOM.createRoot(
    elem
    );
    root.render(
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    );
}



