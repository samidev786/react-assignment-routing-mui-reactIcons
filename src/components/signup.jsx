import TextField from '@mui/material/TextField';
import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import Navbar from "./navbar"
import Footer from "./footer"
const card = () => {

  return(
    <>
    <Navbar></Navbar>
    <div style={{minHeight:"100vh",display:'flex',alignItems:"center",justifyContent:"center",marginTop:"2rem"}}>
    <Box sx={{
    display:"flex",
    flexDirection:"column",
    gap:"1rem",
    padding:"2rem 1.5rem",
    margin:"1.2rem 0.5rem",
    boxShadow:"0px 0px 4px grey",
    borderRadius:"0.5rem",
    width:"fit-content"
    }}>
      <h1 style={{textAlign:"center",fontFamily:"Arial",fontWeight:700,marginBottom:"0.8rem"}}>Create Account</h1>
      <TextField sx={{borderRadius:"0.5rem",width:"280px",boxShadow:"0px 0px 1px grey",outline:"none","& label":{fontSize:"1rem"}}} id="outlined-basic" label="name" variant="outlined" />
      <TextField sx={{borderRadius:"0.5rem",width:"280px",boxShadow:"0px 0px 1px grey",outline:"none","& label":{fontSize:"1rem"}}} id="outlined-basic" label="email" variant="outlined" />
      <TextField sx={{borderRadius:"0.5rem",width:"280px",boxShadow:"0px 0px 1px grey",outline:"none","& label":{fontSize:"1rem"}}} label="password" />
      <Button sx={{width:"100%",background:"#ff5252",color:"#fff",borderRadius:"0.5rem",fontSize:"1rem",fontWeight:"bold"}}>Create</Button>
      <Link style={{color:"#ff5252",fontFamily:"Arial",textAlign:"center",cursor:"pointer",marginTop:"0.5rem"}} to='/login'>Go to Login</Link>
       </Box>
    </div>
    <Footer></Footer>
    </>
  )
};
export default card;