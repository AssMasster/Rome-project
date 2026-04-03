import {
    Button, Card, CardMedia, Container, Typography, Box,
    Dialog, DialogTitle, DialogContent, DialogActions,
    TextField, Select, MenuItem, Snackbar, Alert,
    IconButton,
    FormControl,
    InputLabel
} from "@mui/material";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";
import Caesar from '../assets/GaiusJuliusCaesar.jpg';
import { useEffect, useState } from "react";
import { Close } from "@mui/icons-material";

interface Battle {
    id: number;
    name: string;
    years: string;
    description: string;
    participants: Array<Person>;
    image?: string;
}

interface Person {
    id: number;
    name: string;
    years: string;
    politicalSide: string;
    description: string;
    image?: string;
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

    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState<Person>(person);
    const [isSaving, setIsSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const queryClient = useQueryClient();

    // Синхронизация формы с актуальными данными персонажа
    useEffect(() => {
        setFormData(person);
    }, [person]);

    const handleSave = async () => {
        setIsSaving(true);
        setErrorMessage(null);
        try {
            const response = await fetch(`http://localhost:3001/persons/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (!response.ok) throw new Error('Ошибка сохранения');
            // Успех: обновляем кэш и закрываем диалог
            await queryClient.invalidateQueries({ queryKey: ['person', id] });
            await queryClient.invalidateQueries({ queryKey: ['persons'] }); // если список тоже нужен
            setOpen(false);
        } catch (error: any) {
            setErrorMessage(error.message || 'Не удалось сохранить данные');
        } finally {
            setIsSaving(false);
        }
    };

    const handleClose = () => {
        if (!isSaving) setOpen(false);
    };

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Button component={Link} to="/another" sx={{ mb: 2 }}>← Назад к списку</Button>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {/* Блок с изображением */}
                <Box sx={{ width: { xs: '100%', md: '33.333%' } }}>
                    <Card>
                        <CardMedia
                            component="img"
                            image={person.image || Caesar}
                            alt={person.name}
                            sx={{ height: 400, objectFit: 'cover' }}
                        />
                    </Card>
                </Box>

                {/* Блок с текстом */}
                <Box sx={{ flex: 1, minWidth: 250 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="h3" gutterBottom>{person.name}</Typography>
                        <Button variant="outlined" onClick={() => setOpen(true)}>Редактировать</Button>
                    </Box>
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
                            <Typography variant="h5" gutterBottom sx={{ mt: 2 }}>Участвовал в битвах:</Typography>
                            <ul>
                                {battles.map((b: Battle) => (
                                    <li key={b.id}>
                                        <Link
                                            to={`/battle/${b.id}`}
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

            {/* Диалог редактирования */}
            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
                <DialogTitle>Редактирование персонажа</DialogTitle>
                <IconButton
                    aria-label="close"
                    onClick={handleClose}
                    sx={{
                        position: 'absolute',
                        right: 8,
                        top: 8,
                        color: (theme) => theme.palette.grey[500],
                    }}
                ><Close /></IconButton>
                <DialogContent dividers>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
                        <TextField
                            label="Имя"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            fullWidth
                        />
                        <TextField
                            label="Годы жизни"
                            value={formData.years}
                            onChange={(e) => setFormData({ ...formData, years: e.target.value })}
                            fullWidth
                        />
                        <FormControl fullWidth margin="normal">
                            <InputLabel id="political-side-label">Политическая сторона</InputLabel>
                            <Select
                                labelId="political-side-label"
                                id="political-side-select"
                                value={formData.politicalSide}
                                onChange={(e) => setFormData({ ...formData, politicalSide: e.target.value })}
                                label="Политическая сторона"
                            >
                                <MenuItem value="популяры">Популяры</MenuItem>
                                <MenuItem value="оптиматы">Оптиматы</MenuItem>
                            </Select>
                        </FormControl>
                        <TextField
                            label="Описание"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            multiline
                            rows={4}
                            fullWidth
                        />
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} disabled={isSaving}>Отмена</Button>
                    <Button onClick={handleSave} variant="contained" disabled={isSaving}>
                        {isSaving ? 'Сохранение...' : 'Сохранить'}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Уведомление об ошибке */}
            <Snackbar
                open={!!errorMessage}
                autoHideDuration={6000}
                onClose={() => setErrorMessage(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert onClose={() => setErrorMessage(null)} severity="error" sx={{ width: '100%' }}>
                    {errorMessage}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export { PersonDetails };