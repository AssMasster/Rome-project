import {
    Button, Card, CardMedia, Container, Typography, Box,
    Dialog, DialogTitle, DialogContent, DialogActions,
    TextField, Select, MenuItem, Snackbar, Alert,
    IconButton,
    FormControl,
    InputLabel,
    Autocomplete,
    useTheme,
    Stack,
    Chip
} from "@mui/material";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";
import Caesar from '../../assets/GaiusJuliusCaesar.jpg';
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

const BattleDetails = () => {
    const { id } = useParams<{ id: string }>();
    const { data: battle } = useSuspenseQuery({
        queryKey: ['battle', id],
        queryFn: () => fetch(`http://localhost:3001/battles/${id}`).then(res => res.json())
    });
    const { data: allpersons } = useSuspenseQuery({
        queryKey: ['persons'],
        queryFn: () => fetch(`http://localhost:3001/persons`).then(res => res.json())
    });


    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState<Battle>(battle);
    const [isSaving, setIsSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const queryClient = useQueryClient();
    const theme = useTheme()

    // Синхронизация формы с актуальными данными персонажа
    useEffect(() => {
        setFormData(battle);
    }, [battle]);

    const handleSave = async () => {
        setIsSaving(true);
        setErrorMessage(null);
        try {
            const response = await fetch(`http://localhost:3001/battles/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (!response.ok) throw new Error('Ошибка сохранения');
            // Успех: обновляем кэш и закрываем диалог
            await queryClient.invalidateQueries({ queryKey: ['battle', id] });
            await queryClient.invalidateQueries({ queryKey: ['battles'] }); // если список тоже нужен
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
        <Box>
<Box sx={{
  width: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  position: 'sticky',
  top: 0,
  backgroundColor: theme.palette.background.default,
  zIndex: 1,
  p: 2,
  boxSizing: 'border-box'
}}>
  <Button component={Link} to="/Battles">← Назад к списку</Button>
  <Typography variant="h3">{battle.name}</Typography>
  <Button variant="outlined" onClick={() => setOpen(true)}>Редактировать</Button>
</Box>

            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Box sx={{ display: 'block', flexWrap: 'wrap', gap: 4 }}>
                    {/* Блок с изображением */}
                    <Box sx={{ width: { xs: '100%' } }}>
                        <Card>
                            <CardMedia
                                component="img"
                                image={battle.image || Caesar}
                                alt={battle.name}
                                sx={{ objectFit: 'contain' }}
                            />
                        </Card>
                    </Box>

                    {/* Блок с текстом */}
                    <Box sx={{ flex: 1, minWidth: 250 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'baseline', gap: '10px' }}>
                            <Typography variant="h5" gutterBottom>Дата:</Typography>
                            <Typography variant="subtitle1" gutterBottom color="text.secondary">{battle.years}</Typography>
                        </Box>
                        <Typography variant="body1">{battle.description}</Typography>

                        {battle.participants.length > 0 && (
                            <Box sx={{ mt: 2 }}>
                                <Typography variant="h5" gutterBottom>Участники:</Typography>
                                <Stack direction="row" flexWrap="wrap" useFlexGap spacing={1}>
                                    {battle.participants.map((p: Person) => (
                                        <Chip
                                            key={p.id}
                                            label={p.name}
                                            component={Link}
                                            to={`/person/${p.id}`}
                                            clickable
                                            variant="outlined"
                                            size="small"
                                        />
                                    ))}
                                </Stack>
                            </Box>
                        )}
                    </Box>
                </Box>

                {/* Диалог редактирования */}
                <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
                    <DialogTitle>Редактирование битвы</DialogTitle>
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
                                label="Название"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                fullWidth
                            />
                            <TextField
                                label="Дата"
                                value={formData.years}
                                onChange={(e) => setFormData({ ...formData, years: e.target.value })}
                                fullWidth
                            />
                            <Autocomplete
                                multiple
                                limitTags={2}
                                value={formData.participants}
                                onChange={(e, newValue) => {
                                    //Добавить обновление поля битвы у новых участников
                                    setFormData({ ...formData, participants: newValue });
                                }}
                                options={allpersons}
                                getOptionLabel={(option) => option.name}
                                isOptionEqualToValue={(option, value) => option.id === value.id}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Участники"
                                        placeholder="Выберите участников"
                                    />
                                )}
                            />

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
            </Container >
        </Box>
    );
};

export { BattleDetails };