import Navbar from "./navbar";
import Footer from "./footer";
import React, { useEffect, useState } from 'react';
import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { red } from '@mui/material/colors';
import axios from "axios"
import Grid from '@mui/material/Grid';
import Rating from '@mui/material/Rating';
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import { useNavigate } from "react-router-dom";
// import FavoriteIcon from '@mui/icons-material/Favorite';
// import ShareIcon from '@mui/icons-material/Share';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import MoreVertIcon from '@mui/icons-material/MoreVert';



const Products = () => {
    const [data,setData] = useState([]);
    const [loading,setLoading] = useState(true);
    useEffect(()=>{
let config = {
  method: 'get',
  maxBodyLength: Infinity,
  url: 'https://fakestoreapi.com/products',
  headers: {  },
};

axios.request(config)
.then((response) => {
  console.log(response.data);
  setData(response.data)
  setLoading(false)
})
.catch((error) => {
  console.log(error);
});

    },[])
    return(
        <>
<Navbar></Navbar>
<Grid  container spacing={3} sx={{width:"90%",margin:"7rem auto",display:"flex",justifyContent:"center",alignItems:"center"}}>
    {loading?(<img style={{width:"120px",height:"auto"}} src='https://i.sstatic.net/kOnzy.gif' />):(
      data.map((v,i)=>{
    return(
<FoodCard key={i} data={v}/>
    )
})
    )}
</Grid>
<Footer></Footer>        
        </>
    )
}
const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme }) => ({
  marginLeft: 'auto',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: 'rotate(0deg)',
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: 'rotate(180deg)',
      },
    },
  ],
}));

function FoodCard(prop) {
    const navigate = useNavigate()
     const [value, setValue] = React.useState(2);
  const [expanded, setExpanded] = React.useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} sx={{display:"flex",justifyContent:"center"}}>
        <Card sx={{ maxWidth: 345 ,boxShadow:"0px 0px 5px grey",borderRadius:"1rem"}}>
      <CardMedia
        component="img"
        height="194"
        image={prop.data.image}
        alt={prop.data.title}
        sx={{padding:"0.5rem"}}
      />
      <CardContent>

        {/* title  */}
        <h2>
        <Typography variant="body2"
        sx={{ 
    color: 'text.secondary',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 1,  // Number of lines to show
    WebkitBoxOrient: 'vertical',
    marginBottom:"1rem",
    fontSize:"1.2rem"
  }}
        >
        {prop.data.title}
        </Typography>
        </h2>

        {/* description */}
        <Typography variant="body2"
        sx={{ 
    color: 'text.secondary',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 3,  // Number of lines to show
    WebkitBoxOrient: 'vertical',
    fontSize:"1rem"
  }}
        >
          {prop.data.description}
        </Typography>

        {/* price  */}
        <h3 style={{margin:"1rem 0 0.5rem 0",fontFamily:"arial"}}>         
        ${prop.data.price}
        </h3>

        {/* Rating  */}
        <Box sx={{ '& > legend': { mt: 2 } }}>
      <Rating
      readOnly
        name="simple-controlled"
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      />
     </Box>

     <Button onClick={()=>navigate(`/products/${prop.data.id}`)} sx={{marginTop:"1rem",background:"#ff5252",fontSize:"0.8rem"}} variant="contained">View Details</Button>
      </CardContent>
    </Card>
    </Grid>
  );
}

export default Products;