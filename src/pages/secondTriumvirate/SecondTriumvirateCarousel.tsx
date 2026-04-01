import { Box, Button, Fade, IconButton, MobileStepper, Typography, useTheme } from "@mui/material"
import { useState } from "react"
import { Link } from "react-router"
import { ChevronLeft, ChevronRight } from "@mui/icons-material"
import Augustus from '../../assets/Augustus.png'
import Antonius from '../../assets/Antonius.png'
import Lepidus from '../../assets/Lepidus.png'

const SecondTriumvirateCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState<number>(0)
    const theme = useTheme()
    const triumvirates = [
        {
            id: 1,
            name: 'Gaius Julius Caesar Octavianus (Augustus)',
            quote: '"Marcus Velleius Paterculus": Nihil deinde optare a diis homines, nihil dii hominibus praestare possunt... quod non Augustus post reditum suum praestiterit.',
            backgroundImage: Augustus,
            detailLink: 'OctavianAugustus'
        },
        {
            id: 2,
            name: 'Marcus Aemilius Lepidus',
            quote: '"Marcus Velleius Paterculus": Lepidus, vir omnium vanissimus, nec ulla fortuna dignus, cum exerceretur a militibus, deinde a Caesare desereretur.',
            backgroundImage: Lepidus,
            detailLink: 'MarcusLepidus'
        },
        {
            id: 3,
            name: 'Marcus Antonius',
            quote: '"Marcus Tullius Cicero": Hunc unum diem, unum inquam hodiernum diem, hoc punctum temporis, quo loquor, defende, si potes.',
            backgroundImage: Antonius,
            detailLink: 'MarkAntony'
        }
    ]
    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % triumvirates.length)
    }
    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + triumvirates.length) % triumvirates.length)
    }

    const current = triumvirates[currentIndex]
    const isPompey = current.id === 4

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

export { SecondTriumvirateCarousel }