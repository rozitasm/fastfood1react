import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Menu from './component/Menu.jsx'
import Navbar from './component/Navbar.jsx'
import Cart from './component/Cart.jsx'
import Contact from './component/Contact.jsx'
import Food from './component/Food.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App/>}/>
        <Route path='/' element={<Navbar/>}>
          <Route path='/menu' element={<Menu/>}/>
          
          <Route path='/menu/:strCategory' element={<Menu/>}/>
          
          <Route path='contact' element={<Contact/>}/>
          <Route path='/menu/:strCategory/:idMeal' element={<Food/>}/>
          <Route path='/cart/:idMeal' element={<Food/>}/>
          <Route path='menu/Cart' element={<Cart/>}/>
 
        </Route>

      </Routes>
    
    </BrowserRouter>
  </StrictMode>,
)
