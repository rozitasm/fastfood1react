// import { useEffect, useState } from "react";
// import '../cart.css'
// import { Link } from "react-router-dom";
// import { Button, Container, Grid2, Paper, Typography } from "@mui/material";

// function Cart(){
//     const data1=JSON.parse(localStorage.getItem('add'));
//     const [item,setitem]=useState(data1)


  
    
//    const removehandler=(id)=>{
    
//     const data=item.filter((item,index)=>index!==id)
//     setitem(data)
//     localStorage.setItem('add', JSON.stringify(data));
//    }
   

//    const totalprice=(item )  ? item.reduce((sum,e)=>sum+((e.quantity||1)*100),0): 0
//     return(
//         <>
//         {/* className="main-cart" */}
        
//         <div className="cart">
        
//             <Typography variant="h4" align="center" gutterBottom>
//             Shopping Cart  
//             </Typography>
        
//         <Grid2 className="sabad-container">
       
//             {item&&
//                 item.map((e,index)=>{
//                     return(
//                         <div >
//                         <Grid2 size={{xs:12,sm:6,md:6}}  key={index}>
//                             <Paper sx={{ p: 2, textAlign: "center" ,bgcolor:'rgba(237, 240, 230, 0.749)',margin:'10px'}}>
//                             <Grid2 container spacing={2}   alignItems="center">
                                
//                                 <Grid2 size={{xs:12,sm:6, md:6}} sx={{width:{xs:'40%',md:'40%'}}}>
//                                     <img src={e.strMealThumb} alt="" width="100%" style={{ borderRadius: 8 }} />
//                                 </Grid2>

                                
//                                 <Grid2 size={{xs:12,md:6}}>
//                                     <Typography variant="h6">{e.strMeal}</Typography>
//                                     <Typography variant="body1" color="textSecondary">price: 100$</Typography>
//                                     <Link to={`/cart/${e.idMeal}`}>
//                                         <Button  sx={{ backgroundColor: '#FFC166', color: 'white',mr:1, mt: 1, '&:hover': { backgroundColor: '#FFC133' } }} variant="contained" >
//                                             info
//                                         </Button>
//                                     </Link>
//                                     <Button sx={{ color: 'white', mt: 1 }} variant="contained" color="secondary" onClick={() => removehandler(index)}>
//                                         ❌ Remove
//                                     </Button>
                                    
//                                 </Grid2>
//                             </Grid2>
//                     </Paper>
//                     </Grid2>
//                     </div>
//                     )
//                 })
//             }
//             <Grid2 justifyContent="space-between" alignItems="center" sx={{ mt: 4 }} className="action-buttons">
            
//             <Link to={'/menu'}className="back-to-menu">
//                 <Typography variant="contained" color="primary" >Back to menu</Typography>
//             </Link>
//             <div className="total-price">
//                 <Typography variant="h6">total price: {totalprice} $</Typography>
//             </div>
//             </Grid2>
//         </Grid2>
//         </div>
        
//         </>
//     )
// }

// export default Cart;

import { useEffect, useState } from "react";
import "../cart.css";
import { Link } from "react-router-dom";
import { Button, Container, Grid, Paper, Typography, Box } from "@mui/material";

function Cart() {
  const data1 = JSON.parse(localStorage.getItem("add"));
  const [item, setitem] = useState(data1);

  const removehandler = (id) => {
    const data = item.filter((_, index) => index !== id);
    setitem(data);
    localStorage.setItem("add", JSON.stringify(data));
  };

  const totalprice = item ? item.reduce((sum, e) => sum + ((e.quantity || 1) * 100), 0) : 0;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>

      {/* هدر همیشه نمایش داده می‌شود */}
      <Typography variant="h4" align="center" style={{marginTop:"2em"}} sx={{ fontWeight: 600, mb: 4 }}>
        Shopping Cart 🛒
      </Typography>

      {/* اگر سبد خالی بود */}
      {(!item || item.length === 0) && (
        <Box
          sx={{
            textAlign: "center",
            mt: 6,
            py: 6,
            border: "2px dashed #ccc",
            borderRadius: 4,
            color: "#777"
          }}
        >
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 500 }}>
            Your cart is empty 
          </Typography>

          <Link to="/menu" style={{ textDecoration: "none" }}>
            <Button variant="contained" sx={{ bgcolor: "#FFC166", "&:hover": { bgcolor: "#FFA844" } }}>
              Back to Menu
            </Button>
          </Link>
        </Box>
      )}

      {/* اگر سبد پر بود */}
      {item && item.length > 0 && (
        <>
          <Grid container spacing={3}>
            {item.map((e, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Paper
                  elevation={4}
                  sx={{
                    borderRadius: 3,
                    overflow: "hidden",
                    bgcolor: "rgba(250,250,250,0.9)",
                    transition: "0.3s",
                    "&:hover": { transform: "translateY(-4px)", boxShadow: 6 }
                  }}
                >
                  <Box sx={{ height: 180, overflow: "hidden" }}>
                    <img
                      src={e.strMealThumb}
                      alt={e.strMeal}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </Box>

                  <Box sx={{ p: 2, textAlign: "center" }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {e.strMeal}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      Price: 100$
                    </Typography>

                    <Link to={`/cart/${e.idMeal}`} style={{ textDecoration: "none" }}>
                      <Button
                        variant="contained"
                        sx={{
                          backgroundColor: "#FFC166",
                          color: "white",
                          mr: 1,
                          "&:hover": { backgroundColor: "#FFA844" }
                        }}
                      >
                        Info
                      </Button>
                    </Link>

                    <Button
                      variant="contained"
                      color="error"
                      onClick={() => removehandler(index)}
                    >
                      Remove
                    </Button>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>

          {/* جمع قیمت */}
          <Box
            sx={{
              mt: 4,
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 2,
              alignItems: "center"
            }}
          >
            <Link to="/menu" style={{ textDecoration: "none" }}>
              <Button variant="outlined" sx={{ fontWeight: 600 }}>
                Back to Menu
              </Button>
            </Link>

            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Total price: {totalprice} $
            </Typography>
          </Box>
        </>
      )}
    </Container>
  );
}

export default Cart;
