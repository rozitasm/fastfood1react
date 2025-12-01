import { useRef, useState } from "react";
import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import '../menu.css'
import bannerimage from "../assets/1.jpg"



function Menu(){
    const [menu,setmenu]=useState([])
    const [category,setcategory]=useState([])
    const [food,setfood]=useState([])
    const [add,setadd]=useState([])
    const section2Ref = useRef(null);
    const navigate=useNavigate();
    const { strCategory } = useParams();


    useEffect(()=>{
        fetch('https://www.themealdb.com/api/json/v1/1/categories.php').then((res)=>{
         return res.json()
        }).then((Ress)=>{
            setmenu(Ress.categories)
            console.log(Ress)
        })
    },[])
    const menuhandler=((e)=>{
     
     setcategory(e)
     
     
     navigate(`/menu/${e}`)
     
   
    

     console.log(e)
     if (section2Ref.current) {
        section2Ref.current.scrollIntoView({ behavior: 'smooth' });  
    }
    
    })
   
   useEffect(()=>{
    const savedPosition = sessionStorage.getItem("scrollPosition");
    console.log("Saved Scroll Position:", savedPosition);
        if (savedPosition) {
            setTimeout(() => {
                window.scrollTo(0, parseInt(savedPosition, 10)); 
            }, 500);
            
        }
   },[])
    useEffect(()=>{
        
        if (strCategory) { 
            fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${strCategory}`)
                .then((rees) => rees.json())
                .then((ress) => {
                    console.log(ress.meals);
                    setfood(ress.meals);

                     
                });
        }
    }, [strCategory]); 

    const clickhandler=(i)=>{
        const data2=JSON.parse(localStorage.getItem('add')) || []
        const dataa=[...data2,i]
        setadd(dataa)
        localStorage.setItem('add',JSON.stringify(dataa));
       
             
          
    }

    const clickhp=()=>{
        
        const scrollPosition = window.scrollY; 
    sessionStorage.setItem("scrollPosition", scrollPosition); 
    }
      
    return(
        <>
        <section className="menu">
            <div className="section-banner">
             <img src={bannerimage} alt="" />

            </div>

            <div className="section1">
        
        <div className="div-category">
          {
            menu.map((u)=>{
              return(  
              <div className="div-category" onClick={()=>menuhandler(u.strCategory)}>
                
                <p >{u.strCategory}</p>
                
                <img src={u.strCategoryThumb} alt="" />
              
                 </div> )
            })
          }
        </div>

        </div>
        <div className="section2" ref={section2Ref}>
        <div className="products">
            {food&&
                food.map((e)=>{
                    return(
                        <div className="photo" >
                

                            <img src={e.strMealThumb} alt="" />
                            <p>{e.strMeal}</p>
                            <br />
                        <h3>price:100$</h3>
                        <button className="button" onClick={()=>clickhandler(e)}>
                            buy
                        </button>
                        <Link to={`/menu/${strCategory}/${e.idMeal}`} onClick={()=>clickhp()}>
                        <button className="info" >
                        
                            info
                        </button>
                        </Link>
                        </div>
                    )
                })
            }
        </div>
        </div>
        </section>
        </>
    )
}

export default Menu;