import { Box, Grid2, Typography } from '@mui/material';
import '../contact.css'



function Contact(){
    return(
        <>
        {/* className="contact-img" */}
            <section className="main-contact">
                <Grid2 container spacing={2} >
                <Grid2  size={{xs:4,sm:6,md:6}} >
                    <Box sx={{overflow:'hidden', height: "100vh"}}>
                    <img style={{ height: '100%', objectFit: 'contain' }} src="https://cdn.vox-cdn.com/uploads/chorus_asset/file/4293349/2015-11-18-otium-013.0.jpg" alt="" />
                    </Box>
                </Grid2>


              
                <Grid2  size={{xs:8,sm:6,md:6}}>
                  <Box  sx={{padding:"25px",pr:{md:'150px'}}} >
                <div className="contact-content">
                
                    
                    <Box sx={{ px: { md: 6 }, textAlign: { xs: 'center', md: 'left' } }}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#222', mb: 3 }}>
              Contact Us 📞🍽
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, color: '#555', fontSize: 16 }}>
              <Typography>
                <strong>📍 Address:</strong> 123 Sample Street, Downtown, City, Country
              </Typography>
              <Typography>
                <strong>📞 Phone:</strong> +1 234 567 890
              </Typography>
              <Typography>
                <strong>📧 Email:</strong> info@yourrestaurant.com
              </Typography>
              <Typography>
                <strong>⏰ Business Hours:</strong>
              </Typography>
              <Typography sx={{ ml: 2 }}>Monday - Thursday: 12:00 PM - 11:00 PM</Typography>
              <Typography sx={{ ml: 2 }}>Friday & Saturday: 12:00 PM - 12:00 AM</Typography>
              <Typography sx={{ ml: 2 }}>Sunday: Closed</Typography>
            </Box>
</Box>


                </div>
                </Box>
                </Grid2>
                </Grid2>
            </section>
        </>
    )
}

export default Contact;