import Navbar from "./navbar";
import Footer from "./footer";
import axios from "axios";
import { useEffect, useState } from "react";
import Container from "@mui/material/Container"
import { useParams } from "react-router-dom";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActionArea from '@mui/material/CardActionArea';
import Grid from "@mui/material/Grid"
import React from "react"
import CardActions from "@mui/material/CardActions"
import { Rating,Box } from "@mui/material";


const TextCard = (
  <React.Fragment>
    <CardContent>
    <h2>Hello world</h2>
    </CardContent>
    <CardActions>
    </CardActions>
  </React.Fragment>
);


const productDetails = () => {
    const {id} = useParams();
    const [data,setData] = useState({})
    const [value,setValue] = useState(0)
   useEffect(()=>{
    let config = {
  method: 'get',
  maxBodyLength: Infinity,
  url: `https://fakestoreapi.com/products/${id}`,
  headers: {  },
};

axios.request(config)
.then((response) => {
  console.log(response.data);
  setData(response.data)
  setValue(response.data.rating.rate)
})
.catch((error) => {
  console.log(error);
});
   },[])
   
return(
    <>
    <Navbar></Navbar>
    <Container sx={{width:"90%",margin:"7rem auto"}}>
       <Grid  container spacing={2}>
         {/* image card  */}
        <Grid item size={{ xs: 12, sm: 12, md: 4, lg: 4, xlg:4 }} sx={{boxShadow:"0px 0px 5px grey",padding:"2rem",borderTopLeftRadius:"6rem",borderBottomRightRadius:"6rem" }}>
      <CardActionArea >
        <CardMedia
          component="img"
          height="auto"
          image={data.image}
          alt="green iguana"
  
        />
</CardActionArea>
    </Grid>
    <Grid item  size={{ xs: 12, sm: 12, md: 8, lg:8, xlg:8 }} sx={{paddingLeft:"1rem"}}>
        <h1 style={{fontFamily:"arial",color:"#414141",fontWeight:"550"}}>{data.title}</h1>
        <p style={{fontSize:"1.1rem",color:"#696969",fontFamily:"arial",marginTop:"1.5rem",textAlign:"justify"}}>{data.description}</p>
        <h2 style={{fontFamily:"arial",marginTop:"1rem",color:"green"}}>${data.price}</h2>
         <Box>
          <h2 style={{marginTop:"1.1rem",marginBottom:"0.5rem",fontFamily:"arial"}}>Rating</h2>
      <Rating
      readOnly
        name="simple-controlled"
        value={value}
        sx={{fontSize:"2rem"}}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      />
     </Box>
     <button style={{marginTop:"1rem",fontSize:"1.1rem",padding:"0.5rem 1rem",borderRadius:"0.5rem",border:"none",background:"#ff5252",color:"#fff"}}>Order Now</button>
    </Grid>
    
       </Grid>
    </Container>
    <Footer></Footer>
    </>
)
}
export default productDetails;