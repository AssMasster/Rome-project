import { AppBar, Box, Button, Container, Toolbar } from "@mui/material"
import { Link as RouterLink } from 'react-router';
import spqr from '../assets/SpqrIcon.png'

const Navbar = () => {
    return (
        <AppBar position="static">
            <Container maxWidth='lg'>
                <Toolbar disableGutters>
                    <Box sx={{ flex: 1 }}>
                        {/* <img src={spqr} alt='logo spqr' width={36} height={36} /> */}
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Button component={RouterLink}
                            to='/'
                            color="inherit"
                        >
                            Rome
                        </Button>
                        <Button component={RouterLink} to='/FirstTriumvirate' color="inherit">
                            FirstTriumvirate
                        </Button>
                        <Button component={RouterLink} to='/SecondTriumvirate' color="inherit">
                            SecondTriumvirate
                        </Button>
                        <Button component={RouterLink} to='/Another' color="inherit">
                            Another persons
                        </Button>
                        <Button component={RouterLink} to='/Battles' color="inherit">
                            Battles
                        </Button>
                    </Box>
                    <Box sx={{ flex: 1 }} />
                </Toolbar>
            </Container>
        </AppBar>
    )
}

export { Navbar }