import { Box, Button, Fade, IconButton, MobileStepper, Typography, useTheme } from "@mui/material"
import { useState } from "react"
import { Link } from "react-router"
import { ChevronLeft, ChevronRight } from "@mui/icons-material"
import Crassus from '../../assets/MarcusLiciniusCrassus.png'
import Magnus from '../../assets/GnaeusPompeiusMagnus.png'
import Caesar from '../../assets/GaiusJuliusCaesar.jpg'

const FirstTriumvirateCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState<number>(0)
    const theme = useTheme()
    const triumvirates = [
        {
            id: 1,
            name: 'Gaius Julius Caesar',
            quote: '"Lucius Cornelius Sulla Felix": In Caesare multos Marios inesse.',
            backgroundImage: Caesar,
            detailLink: 'GaiusJuliusCaesar'
        },
        {
            id: 2,
            name: 'Gnaeus Pompeius Magnus',
            quote: '"Marcus Tullius Cicero": Cuinam igitur imperatorem possumus maiore cum fiducia praeficere, quam ei, qui victoria non modo eos, qui nunc sunt, sed etiam antiquitatis memoriam superarit?',
            backgroundImage: Magnus,
            detailLink: 'GnaeusPompeiusMagnus'
        },
        {
            id: 3,
            name: 'Marcus Licinius Crassus',
            quote: '"Marcus Tullius Cicero": Multi esse dicuntur divites, qui non possunt exercitum suo sumptu alere.',
            backgroundImage: Crassus,
            detailLink: 'MarcusLiciniusCrassus'
        }
    ]
    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % triumvirates.length)
    }
    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + triumvirates.length) % triumvirates.length)
    }

    const current = triumvirates[currentIndex]
    const isPompey = current.id === 2

    return (
        <Box sx={{ position: 'relative', minHeight: '100vh' }}>
            <Box sx={{
                position: "absolute",
                width: "100%",
                height: "100%",
                top: 0,
                left: 0,
                zIndex: 0,
                backgroundImage: `url(${current.backgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }} />
            <Box sx={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: isPompey ? 'flex-end' : 'flex-start',
                justifyContent: 'center',
                minHeight: '100vh',
                p: { xs: 2, md: 4 },
                pl: isPompey ? 0 : { xs: 6, md: 8 },
                pr: isPompey ? { xs: 6, md: 8 } : 0,
                color: 'white',
                textAlign: isPompey ? 'right' : 'left'
            }}>
                <Fade key={currentIndex} in timeout={5000}>
                    <Box sx={{ width: "40%" }}>
                        <Typography variant="h2" gutterBottom>{current.name}</Typography>
                        <Typography variant="h4" sx={{ fontStyle: 'italic', mb: 4 }}>{current.quote}</Typography>
                        <Button component={Link} to={current.detailLink} variant="contained" color="primary">
                            Подробнее
                        </Button>
                    </Box>
                </Fade>
            </Box>

            <MobileStepper
                steps={triumvirates.length}
                activeStep={currentIndex}
                position="static"
                nextButton={<span />}
                backButton={<span />}
                sx={{
                    mt: 4, bgcolor: 'transparent', color: 'white', zIndex: 2, position: 'absolute', bottom: 16, left: 0, right: 0,
                    '& .MuiMobileStepper-dot': {
                        backgroundColor: '#fff',
                    },
                    '& .MuiMobileStepper-dotActive': {
                        backgroundColor: theme.palette.primary.main,
                    }
                }}
            />

            <IconButton
                sx={{
                    position: 'absolute',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    left: 16,
                    zIndex: 2,
                    color: 'white'
                }}
                onClick={handlePrev}
            >
                <ChevronLeft />
            </IconButton>
            <IconButton
                sx={{
                    position: 'absolute',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    right: 16,
                    zIndex: 2,
                    color: 'white'
                }}
                onClick={handleNext}
            >
                <ChevronRight />
            </IconButton>
        </Box>
    );
}

export {FirstTriumvirateCarousel}