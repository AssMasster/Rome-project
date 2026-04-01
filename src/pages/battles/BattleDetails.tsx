import { Button, Card, CardMedia, CircularProgress, Container, Typography, Box } from "@mui/material";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Suspense } from "react";
import { Link, useParams } from "react-router";

interface Battle {
    id: number;
    name: string;
    years: string;
    description: string;
    participants: Array<Person>;
}

interface Person {
    id: number;
    name: string;
    years: string;
    politicalSide: string;
    description: string;
    image?: string; // добавим поле для изображения
}

const PersonDetails = () => {
    const { id } = useParams<{ id: string }>();
    const { data: person } = useSuspenseQuery({
        queryKey: ['person', id],
        queryFn: () => fetch(`http://localhost:3001/persons/${id}`).then(res => res.json())
    });
    const { data: allBattles } = useSuspenseQuery({
        queryKey: ['battles'],
        queryFn: () => fetch(`http://localhost:3001/battles`).then(res => res.json())
    });

    const battles = allBattles.filter((battle: Battle) =>
        battle.participants.some((p) => p.id === person.id)
    );

    // Заглушка для изображения (если нет person.image)
    const placeholderImage = "https://via.placeholder.com/400x500?text=No+Image";

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Button component={Link} to="/another" sx={{ mb: 2 }}>← Назад к списку</Button>

            {/* Основной контейнер с flex */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {/* Блок с изображением */}
                <Box sx={{ width: { xs: '100%', md: '33.333%' } }}>
                    <Card>
                        <CardMedia
                            component="img"
                            image={person.image || placeholderImage}
                            alt={person.name}
                            sx={{ height: 400, objectFit: 'cover' }}
                        />
                    </Card>
                </Box>

                {/* Блок с текстом */}
                <Box sx={{ flex: 1, minWidth: 250 }}>
                    <Typography variant="h3" gutterBottom>{person.name}</Typography>
                    <Typography variant="subtitle1" gutterBottom>Годы жизни: {person.years}</Typography>
                    <Typography
                        variant="subtitle1"
                        color={person.politicalSide === 'популяры' ? 'success.main' : 'error.main'}
                        gutterBottom
                    >
                        {person.politicalSide}
                    </Typography>
                    <Typography variant="body1">{person.description}</Typography>

                    {battles.length > 0 && (
                        <>
                            <Typography variant="h5" gutterBottom>Участвовал в битвах:</Typography>
                            <ul>
                                {battles.map((b: Battle) => (
                                    <li key={b.id}>
                                        <Link
                                            to={`/battles/${b.id}`}
                                            style={{ textDecoration: 'none', color: 'inherit' }}
                                        >
                                            {b.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </Box>
            </Box>
        </Container>
    );
};

export { PersonDetails };