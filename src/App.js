import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import Home from './Pages/Home/index';

const App = () => {

  return (
    <div className='App_root'>
      App
      <Home />
    </div>
  )
}

export default App;