import { Box, Button, Card, CardContent, CardMedia, Typography } from '@mui/material';
import { useSuspenseQuery } from '@tanstack/react-query';
import Pharsalus from '../../assets/Pharsalus.png';
import type { Person } from '../persons/AnotherPersons';
import { Link } from 'react-router';

interface Battle {
    id: number;
    name: string;
    years: string;
    description: string;
    participants: Array<Person>;
}

const Battles = () => {
    const { data } = useSuspenseQuery({
        queryKey: ['battles'],
        queryFn: () => fetch('http://localhost:3001/battles').then(res => res.json())
    });

    return (
        <Box sx={{ px: { xs: 2, md: 4 }, py: 4 }}>
            <Box
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 3,
                    justifyContent: 'center'
                }}
            >
                {data.map((battle: Battle) => (
                    <Card
                        key={battle.id}
                        sx={{
                            width: { xs: '100%', sm: 380 },
                            flexShrink: 0,
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            '&:hover': {
                                transform: 'translateY(-4px)',
                                boxShadow: 6,
                            }
                        }}
                    >
                        <CardMedia
                            component="img"
                            height="200"
                            image={Pharsalus} // замени на person.image, если добавишь поле
                            alt={battle.name}
                            sx={{ objectFit: 'cover' }}
                        />
                        <CardContent sx={{ flexGrow: 1 }}>
                            <Typography variant="h6" gutterBottom fontWeight="bold">
                                {battle.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" gutterBottom>
                                Произошла в {battle.years}
                            </Typography>
                            <Typography variant="body2" gutterBottom fontWeight="bold">
                                Участники: <Box component='span' sx={{ display: "inline" }}>
                                    {battle.participants.map((person, idx) => {
                                        return (
                                            <span key={person.id}>
                                                <Link to={`/person/${person.id}`} style={{ textDecoration: "none", color: "inherit", margin: '0 4px' }}>
                                                    {person.name}
                                                </Link>
                                                {idx < battle.participants.length - 1 && ', '}
                                            </span>
                                        )
                                    })}
                                </Box>
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{
                                display: '-webkit-box',
                                WebkitLineClamp: 5,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis'
                            }} >
                                {battle.description}
                            </Typography>

                            <Link to={`/battle/${battle.id}`}>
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

export { Battles };