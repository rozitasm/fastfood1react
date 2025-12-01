import { data, Link,Outlet } from "react-router-dom"
import '../Navbar.css'
import { useEffect, useState } from "react"



function Navbar(){
    const dat= JSON.parse(localStorage.getItem('add'))||[]
    const [item,setitem]=useState(dat)

    // const update =()=>{
    //    const dat= JSON.parse(localStorage.getItem('add'))||[]
    //    setitem(dat)
    // }

   
    // useEffect(()=>{
    //    const data =JSON.parse(localStorage.getItem('add'))||[]
    //    setitem(data)
       
    // },[])
    // useEffect(()=>{
    //    localStorage.setItem('add',JSON.stringify(item))
    // },[item])
    localStorage.setItem('add',JSON.stringify(item))
    console.log(item.length)
    
    return(
        <>
        <nav className="navbar">
            <div className="navbar-container">
                    <h2 >
                        RS
                    </h2>
            </div>
            <ul className="navbar-links">
                <li>
                    <Link to={'/'}>
                          Home
                    </Link>
                </li>
                <li>
                    <Link to={'menu'}>
                          Menu
                    </Link>
                </li>
                <li>
                    <Link to={'contact'}>
                         Contact
                    </Link>
                </li>
                <li>
                    <Link to={'menu/Cart'}>
                         cart 
                         {/* <span >{item.length}</span> */}
                    </Link>
                </li>



            </ul>




        </nav>
        <Outlet/>
        </>
    )
}
export default Navbar