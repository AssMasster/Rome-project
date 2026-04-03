import { Box, Card, Container, Stack, Typography } from "@mui/material";
import { AnotherPersons } from "./AnotherPersons";
import Caesar from '../assets/GaiusJuliusCaesar.jpg';
import ColUpShift from '../assets/Decorations/ColUpShift.png'
import ColUpCrack from '../assets/Decorations/ColUpCrack.png'
import ColDownCrack from '../assets/Decorations/ColDownCrack.png'
import ColDownShift from '../assets/Decorations/ColDownShift.png'
import { HistorySummary } from "../components/HistorySummary";

const Rome = () => {
    const events = [
        { year: '146 до н.э.', title: 'Разрушение Карфагена (конец Третьей Пунической войны)' },
        { year: '133 до н.э.', title: 'Реформы Тиберия Гракха' },
        { year: '107 до н.э.', title: 'Военные реформы Гая Мария' },
        { year: '88–82 до н.э.', title: 'Гражданская война и диктатура Суллы' },
        { year: '73–71 до н.э.', title: 'Восстание Спартака' },
        { year: '63 до н.э.', title: 'Заговор Катилины' },
        { year: '60 до н.э.', title: 'Образование первого триумвирата' },
    ];

    return (
        <Box>
            {/* Hero-секция с затемнением */}
            <Box sx={{ position: 'relative', height: '100vh' }}>
                <Box sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundImage: `url(${Caesar})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'brightness(0.6)',
                    zIndex: 0,
                }} />
                <Box sx={{
                    position: 'relative',
                    zIndex: 1,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: 'white',
                    px: 2,
                }}>
                    <Typography variant="h1" gutterBottom>Последний век республики</Typography>
                    <Typography variant="h4">От Сципиона Эмилиана до Августа — время кризиса и великих личностей</Typography>
                </Box>
            </Box>

            {/* Блок с краткой историей */}
            <Box sx={{ position: 'absolute', left: '40px', top: '112vh', bottom: 0, width: 200, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pointerEvents: 'none' }}>
                <img src={ColUpShift} alt="" />
                <img src={ColDownShift} alt="" />
            </Box>

            <Container maxWidth="lg" sx={{ py: 6 }}>

                <Typography variant="h2" gutterBottom>Исторический контекст</Typography>
                <HistorySummary />  
            </Container>


            {/* Временная шкала событий */}
            <Container maxWidth="lg" sx={{ py: 6 }}>
                <Typography variant="h2" gutterBottom>Ключевые события</Typography>
                <Stack direction="row" spacing={2} sx={{ overflowX: 'auto', pb: 2 }}>
                    {events.map((event) => (
                        <Card key={event.year} sx={{ minWidth: 220, p: 2, flexShrink: 0 }}>
                            <Typography variant="h6" gutterBottom>{event.year}</Typography>
                            <Typography variant="body2">{event.title}</Typography>
                        </Card>
                    ))}
                </Stack>
            </Container>
            <Box sx={{ position: 'absolute', right: '40px', top: '112vh', bottom: 0, width: 200, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pointerEvents: 'none' }}>
                <img src={ColUpShift} alt="" />
                <img src={ColDownShift} alt="" />
            </Box>

            {/* Галерея личностей (уже существующий компонент) */}
            <Box sx={{ py: 6 }}>
                <Container maxWidth="lg">
                    <Typography variant="h2" gutterBottom>Ключевые фигуры</Typography>
                </Container>
                <AnotherPersons />
            </Box>
        </Box>
    );
};

export { Rome };