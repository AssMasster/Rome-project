import { Box, Button, Card, CardContent, CardMedia, Typography } from '@mui/material';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import Caesar from '../assets/GaiusJuliusCaesar.jpg'

export interface Person {
    id: number;
    name: string;
    years: string;
    politicalSide: string;
    description: string;
    image?: string;
}

const AnotherPersons = () => {
    const { data } = useSuspenseQuery({
        queryKey: ['persons'],
        queryFn: () => fetch('http://localhost:3001/persons').then(res => res.json())
    });

    return (
        <Box sx={{ px: { xs: 2, md: 4 }, py: 4 }}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'center' }}>
                {data.map((person: Person) => (
                    <Card key={person.id} sx={{
                        width: { xs: '100%', sm: 280 },
                        flexShrink: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 }
                    }}>
                        <CardMedia
                            component="img"
                            height="300"
                            image={person.image || Caesar}
                            alt={person.name}
                            sx={{ objectFit: 'cover' }}
                        />
                        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                            <Box sx={{ flexGrow: 1 }}>
                                <Typography variant="h6" gutterBottom fontWeight="bold">
                                    {person.name}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                    Годы жизни: {person.years}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: person.politicalSide === 'популяры' ? 'success.main' : 'error.main',
                                        fontWeight: 'medium',
                                        mb: 1
                                    }}
                                >
                                    {person.politicalSide}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{
                                    display: '-webkit-box',
                                    WebkitLineClamp: 3,     
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis'
                                }} >
                                    {person.description}
                                </Typography>
                            </Box>
                            <Link to={`/person/${person.id}`}>
                                <Button
                                    variant="contained"
                                    size="small"
                                    sx={{
                                        mt: 2,
                                        borderRadius: 20,
                                        textTransform: 'none',
                                        transition: 'all 0.2s',
                                        '&:hover': { transform: 'translateY(-2px)' }
                                    }}
                                >
                                    Подробнее
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </Box>
        </Box>
    );
};

export { AnotherPersons };