import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { 
    Container, Paper, Typography, TextField, Button, Box, 
    MenuItem, Select, FormControl, InputLabel, CircularProgress, 
    Stack, Avatar, Divider 
} from '@mui/material';
import { createTicket } from '../store/ticketSlice';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

export const NewTicketPage: React.FC = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    
    const { priorities, loading: configLoading } = useAppSelector((state) => state.config);
    const { control, handleSubmit, formState: { isSubmitting } } = useForm({
        defaultValues: {
            subject: '',
            priority_id: '',
            description: ''
        }
    });

    if (configLoading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="80vh">
                <CircularProgress size={60} thickness={4} />
            </Box>
        );
    }

    const onSubmit = async (data: any) => {
        try {
            await dispatch(createTicket(data)).unwrap();
            navigate('/dashboard');
        } catch (err) {
            console.error("Failed to create ticket:", err);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 12, mb: 4 }}>
            <Paper elevation={0} sx={{ 
                p: 4, 
                borderRadius: 4, 
                border: '1px solid #e2e8f0',
                bgcolor: '#fff'
            }}>
                <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                    <Avatar sx={{ bgcolor: '#eff6ff', color: '#2563eb' }}>
                        <AddCircleOutlineIcon />
                    </Avatar>
                    <Box>
                        <Typography variant="h5" fontWeight="800" color="#1e293b">פתיחת פנייה חדשה</Typography>
                        <Typography variant="body2" color="textSecondary">מלא את הפרטים ונחזור אליך בהקדם</Typography>
                    </Box>
                </Stack>

                <Divider sx={{ mb: 4 }} />

                <form onSubmit={handleSubmit(onSubmit)}>
                    <Stack spacing={3}>
                        <Controller
                            name="subject"
                            control={control}
                            rules={{ required: "זהו שדה חובה" }}
                            render={({ field, fieldState: { error } }) => (
                                <TextField 
                                    {...field} 
                                    label="נושא הפנייה" 
                                    fullWidth 
                                    variant="outlined"
                                    error={!!error}
                                    helperText={error?.message}
                                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                                />
                            )}
                        />

                        <Controller
                            name="priority_id"
                            control={control}
                            rules={{ required: "יש לבחור רמת דחיפות" }}
                            render={({ field, fieldState: { error } }) => (
                                <FormControl fullWidth error={!!error}>
                                    <InputLabel>רמת דחיפות</InputLabel>
                                    <Select 
                                        {...field} 
                                        label="רמת דחיפות"
                                        sx={{ borderRadius: 2 }}
                                    >
                                        {priorities.map((p) => (
                                            <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>
                                        ))}
                                    </Select>
                                    {error && <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>{error.message}</Typography>}
                                </FormControl>
                            )}
                        />

                        <Controller
                            name="description"
                            control={control}
                            rules={{ required: "נא להוסיף תיאור" }}
                            render={({ field, fieldState: { error } }) => (
                                <TextField 
                                    {...field} 
                                    label="תיאור המקרה בהרחבה" 
                                    multiline 
                                    rows={5} 
                                    fullWidth 
                                    error={!!error}
                                    helperText={error?.message}
                                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                                />
                            )}
                        />

                        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                            <Button 
                                type="submit" 
                                variant="contained" 
                                size="large" 
                                fullWidth
                                disabled={isSubmitting}
                                sx={{ 
                                    borderRadius: 2, 
                                    py: 1.5, 
                                    fontWeight: 'bold',
                                    boxShadow: 'none',
                                    '&:hover': { boxShadow: 'none', bgcolor: '#1d4ed8' }
                                }}
                            >
                                {isSubmitting ? <CircularProgress size={24} color="inherit" /> : 'שלח פנייה'}
                            </Button>
                            
                            <Button 
                                variant="outlined" 
                                size="large" 
                                fullWidth
                                onClick={() => navigate('/dashboard')}
                                sx={{ 
                                    borderRadius: 2, 
                                    py: 1.5, 
                                    fontWeight: 'bold',
                                    color: '#64748b',
                                    borderColor: '#e2e8f0',
                                    '&:hover': { borderColor: '#cbd5e0', bgcolor: '#f8fafc' }
                                }}
                            >
                                ביטול
                            </Button>
                        </Stack>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
};