import { Box, Typography, Paper} from "@mui/material";
import icon from '../../assets/SpqrIcon.png'

const TriumvirDetails = () => {
    const sections = [
        {
            id: 1,
            gridTemplateAreas: [
                'img title title title shift text3 text3 fact fact',
                'text1 text1 text2 text2 shift text3 text3 img2 img2',
                'img1 img1 text2 text2 shift text3 text3 img2 img2',
                'img1 img1 text2 text2 shift text3 text3 img2 img2'
            ],
            content: {
                img: (
                    <Box
                        component="img"
                        src={icon}
                        alt="Caesar portrait"
                        sx={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 2 }}
                    />
                ),
                img1: (
                    <Box
                        component="img"
                        src={icon}
                        alt="Roman forum"
                        sx={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 2 }}
                    />
                ),
                img2: (
                    <Box
                        component="img"
                        src={icon}
                        alt="Roman coins"
                        sx={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 2 }}
                    />
                ),
                title: (
                    <Typography variant="h2" sx={{ fontWeight: 'bold', color: '#fff', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                        Гай Юлий Цезарь
                    </Typography>
                ),
                shift: (
                    <Box>

                    </Box>
                ),
                text1: (
                    <Typography variant="body1" sx={{ color: '#fff', lineHeight: 1.6 }}>
                        Родился в патрицианской семье, но его родственники не обладали большим влиянием. С ранних лет проявил амбиции и ораторский талант.
                    </Typography>
                ),
                text2: (
                    <Typography variant="body1" sx={{ color: '#fff', lineHeight: 1.6 }}>
                        В 63 г. до н.э. избран великим понтификом. В 62 г. стал претором, а в 61–60 гг. наместником Дальней Испании, где прославился успешными военными кампаниями.
                    </Typography>
                ),
                text3: (
                    <Typography variant="body1" sx={{ color: '#fff', lineHeight: 1.6 }}>
                        В 60 г. до н.э. организовал тайный союз с Помпеем и Крассом — первый триумвират, что открыло ему путь к консульству 59 г. до н.э.
                    </Typography>
                ),
                fact: (
                    <Paper elevation={3} sx={{ p: 2, bgcolor: '#f5e6d3', borderRadius: 2 }}>
                        <Typography variant="h6" fontWeight="bold">📜 Факт</Typography>
                        <Typography>В 63 г. до н.э. на процессе против Катилины Цезарь выступил против смертной казни заговорщиков, чем заслужил уважение сената.</Typography>
                    </Paper>
                )
            }
        },

    ];

    return (
        <Box sx={{ display: "flex", flexDirection: 'column', width: '100%', overflowY: 'hidden', height: '100vh' }}>
            {sections.map((section) => (
                <Box
                    key={section.id}
                    sx={{
                        display: 'grid',
                        gridTemplateAreas: section.gridTemplateAreas.map(row => `"${row}"`).join(' '),
                        gridTemplateColumns: "repeat(9, 1fr)",
                        gridTemplateRows: "auto auto auto auto",
                        height: '100vh',
                        gap: 2,
                        p: 2,
                        background: 'linear-gradient(135deg, #1a2a3a 0%, #0f1a24 100%)',
                        overflowY: 'hidden'
                    }}
                >
                    {Object.entries(section.content).map(([name, element]) => (
                        <Box key={name} sx={{ gridArea: name }}>
                            {element}
                        </Box>
                    ))}
                </Box>
            ))}
        </Box>
    );
};

export { TriumvirDetails };