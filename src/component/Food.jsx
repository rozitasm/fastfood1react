import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import '../Food.css'

function Food(){
    const[detail,setdetail]=useState([])
     const {idMeal,strCategory}=useParams()
     console.log(strCategory)
     const navigate=useNavigate();
    useEffect(()=>{
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`).then((res)=>{
            return res.json()
        }).then((ress)=>{
            setdetail(ress.meals[0])
            console.log(ress.meals[0])
        })
    },[idMeal])
    const clickhandler=()=>{
        
            navigate(`/menu/${strCategory}`)
            
    }
    return(
        <>
          <section className="pr">
             <section className="pr1">
                <div className="pr-img">
                    <img src={detail.strMealThumb} alt="" />
                    
                </div>
                <button onClick={clickhandler} className="click">
                    back to menu
                </button>
                </section>
                <section className="pr2">
                <div>
                    <h2>{detail.strMeal}</h2>
                </div>
                <ul>
                    <li>
                        {detail.strIngredient1}
                        <p>{detail.strMeasure1}</p>
                    </li>

                    <li>
                        {detail.strIngredient2}
                        <p>{detail.strMeasure2}</p>
                    </li>
                    <li>
                        {detail.strIngredient3}
                        <p>{detail.strMeasure3}</p>
                    </li>
                    <li>
                        {detail.strIngredient4}
                        <p>{detail.strMeasure4}</p>
                    </li>
                    <li>
                        {detail.strIngredient5}
                        <p>{detail.strMeasure5}</p>
                    </li>
                    <li>
                        {detail.strIngredient6}
                        <p>{detail.strMeasure6}</p>
                    </li>
                    <li>
                        {detail.strIngredient7}
                        <p>{detail.strMeasure7}</p>
                    </li>
                    <li>
                        {detail.strIngredient8}
                        <p>{detail.strMeasure8}</p>
                    </li>
                    <li>
                        {detail.strIngredient9}
                        <p>{detail.strMeasure9}</p>
                    </li>
                    <li>
                        {detail.strIngredient10}
                        <p>{detail.strMeasure10}</p>
                    </li>
                    <li>
                        {detail.strIngredient11}
                        <p>{detail.strMeasure11}</p>
                    </li><li>
                        {detail.strIngredient12}
                        <p>{detail.strMeasure12}</p>
                    </li><li>
                        {detail.strIngredient13}
                        <p>{detail.strMeasure13}</p>
                    </li><li>
                        {detail.strIngredient14}
                        <p>{detail.strMeasure14}</p>
                    </li><li>
                        {detail.strIngredient15}
                        <p>{detail.strMeasure15}</p>
                    </li><li>
                        {detail.strIngredient16}
                        <p>{detail.strMeasure16}</p>
                    </li><li>
                        {detail.strIngredient17}
                        <p>{detail.strMeasure17}</p>
                    </li><li>
                        {detail.strIngredient18}
                        <p>{detail.strMeasure18}</p>
                    </li><li>
                        {detail.strIngredient19}
                        <p>{detail.strMeasure19}</p>
                    </li><li>
                        {detail.strIngredient20}
                        <p>{detail.strMeasure20}</p>
                    </li>
                </ul>
                <p>
                    <h3>Instruction</h3>
                    {detail.strInstructions}
                   
                </p>
                <br />
                <br />
                </section>
            </section>    
        </>
    )
}

export default Food;