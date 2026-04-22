import { Box, Container, Typography, Button } from '@mui/material';
import ResponsiveAppBar from "./navbar"
import Footer from "./footer"
import { useNavigate } from 'react-router-dom';
function HomeSection() {
  const navigate = useNavigate()
  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      // background:"red",
      height: '100vh' 
    }}>
    <ResponsiveAppBar />
    <Container
      maxWidth={false}
      disableGutters
      sx={{
        marginTop:"2rem",
        position: 'relative',
        display: 'flex',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        // Step 1: Background image with opacity
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url("https://img.freepik.com/free-photo/paper-shopping-bags-dark-background-top-view_169016-43743.jpg?semt=ais_hybrid&w=740&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.5,  // Image is 50% visible
          zIndex: 0,
        },
        // Step 2: BLACK overlay shade
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.6)',  // 60% black shade
          zIndex: 0,
        }
      }}
    >
      {/* Content - completely solid white text */}
      <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center', color: 'white' }}>
        <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 2,mx:2 }}>
          Online Shop
        </Typography>
        <Typography variant="h6" sx={{ mb: 4 }}>
          High Quality Products, at reasonable price
        </Typography>
        <Button onClick={()=>navigate("/products")} 
          variant="contained" 
          size="large"
          sx={{ 
            bgcolor: '#ff6b6b',
            '&:hover': { bgcolor: '#ff5252' }
          }}
        >
          Explore Now
        </Button>
      </Box>
    </Container>
    <Footer></Footer>
    </Box>
  );
}
export default HomeSection;