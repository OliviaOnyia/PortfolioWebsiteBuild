import { useState } from 'react'

import React from 'react'
import {Route, Routes} from 'react-router'

//components
import Navbar from './components/Navbar'
import Home from './components/Home'
import Header from './components/Header'
import Footer from './components/Footer'

import './styles/App.css'
import './styles/index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

     <Navbar />
      <Header />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Home/>
            }
          />
          </Routes>
      </main>

      {/* <Home /> */}
      {/* rest of the website pages goes here */}

  
      <Footer /> 

      </>
  );
}

export default App;
