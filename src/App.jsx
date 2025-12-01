
import { Link } from 'react-router-dom'
import './App.css'
import Menu from './component/Menu'
import Navbar from './component/Navbar'
import '@fontsource/montserrat'
import { Button, Typography } from '@mui/material'


function App() {
  

  return (
    <>
    <div className='main-bg'>
      <Navbar/>
      <div className='div-menu'>
        
         <Typography  variant="h3" sx={{ color: 'white', fontFamily: 'Montserrat' }}>
          Rs
         </Typography>
         <Typography variant="h5" sx={{ color: 'white', marginTop: '10px' }}>
         "Welcome to RS Restaurant! 🍴
         <br />
         Delicious moments await you."
         </Typography>
         
      </div>
      
       <Link to={'menu'}>
         <Button className='button-menu' variant="contained" >
               Menu
         </Button>
       </Link>
    
    </div>
    </>
  )
}

export default App
