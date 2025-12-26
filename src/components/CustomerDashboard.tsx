import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import {
    Container, Typography, Box, Button, Chip, Paper, IconButton,
    Stack, Divider
} from "@mui/material";
import Grid from "@mui/material/Grid"; 

import AddIcon from '@mui/icons-material/Add';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'; 
import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';

import type { Ticket } from "../types/models";

interface CustomerDashboardProps {
    tickets: Ticket[];
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ tickets }) => {
    const { user } = useAppSelector(state => state.auth);
    const navigate = useNavigate();

    const openTicketsCount = tickets.filter(t => {
        const status = t.status_name?.toLowerCase() || ''; 
        return status !== 'closed' && status !== 'סגור' && status !== 'done';
    }).length;

    return (
        <Container maxWidth="xl" sx={{ mt: 12, mb: 6 }}>
            
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                <Box>
                    <Typography variant="h3" sx={{ fontWeight: 900, color: '#1e293b', mb: 1, letterSpacing: '-0.02em' }}>
                        שלום, {user?.name}
                    </Typography>
                    <Typography variant="h6" color="#64748b" sx={{ fontWeight: 500 }}>
                        ברוך הבא למרכז השירות. הנה ריכוז הפניות שלך:
                    </Typography>
                </Box>
            </Box>

            <Grid container spacing={3} mb={8}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper elevation={0} sx={{ p: 4, borderRadius: 6, border: '1px solid #edf2f7', bgcolor: '#fff' }}>
                        <Typography variant="caption" color="#64748b" fontWeight="bold" sx={{ textTransform: 'uppercase' }}>סה"כ פניות</Typography>
                        <Typography variant="h3" fontWeight="900" color="#1e293b">{tickets.length}</Typography>
                        <Box sx={{ mt: 1, height: 4, width: 40, bgcolor: '#cbd5e0', borderRadius: 2 }} />
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper elevation={0} sx={{ p: 4, borderRadius: 6, border: '1px solid #edf2f7', bgcolor: '#fff' }}>
                        <Typography variant="caption" color="#64748b" fontWeight="bold" sx={{ textTransform: 'uppercase' }}>בטיפול כעת</Typography>
                        <Typography variant="h3" fontWeight="900" color="#f59e0b">{openTicketsCount}</Typography>
                        <Box sx={{ mt: 1, height: 4, width: 40, bgcolor: '#f59e0b', borderRadius: 2 }} />
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Button
                        fullWidth
                        variant="contained"
                        disableElevation
                        startIcon={<AddIcon />}
                        onClick={() => navigate('/tickets/new')}
                        sx={{
                            height: '100%',
                            minHeight: '120px',
                            borderRadius: 6,
                            fontSize: '1.25rem',
                            fontWeight: '900',
                            bgcolor: '#2563eb',
                            '&:hover': { 
                                bgcolor: '#1d4ed8',
                                transform: 'translateY(-4px)',
                                boxShadow: '0 12px 20px -5px rgba(37, 99, 235, 0.3)'
                            },
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                        }}
                    >
                        פתיחת פנייה חדשה
                    </Button>
                </Grid>
            </Grid>

            <Box sx={{ mb: 3 }}>
                <Typography variant="h5" fontWeight="900" color="#1e293b">היסטוריית פניות</Typography>
                <Typography variant="body2" color="#64748b">מעקב אחר פניות אחרונות שפתחת</Typography>
            </Box>

            {tickets.length === 0 ? (
                <Paper elevation={0} sx={{ 
                    p: 8, textAlign: 'center', borderRadius: 8, 
                    bgcolor: '#f8fafc', border: '2px dashed #e2e8f0',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2
                }}>
                    <ConfirmationNumberOutlinedIcon sx={{ fontSize: 60, color: '#cbd5e0' }} />
                    <Typography variant="h6" color="#64748b" fontWeight="600">
                        אין לך פניות פעילות כרגע. צריכים עזרה? אנחנו כאן.
                    </Typography>
                </Paper>
            ) : (
                <Paper elevation={0} sx={{ borderRadius: 6, border: '1px solid #edf2f7', overflow: 'hidden', bgcolor: '#fff' }}>
                    <Stack divider={<Divider flexItem />}>
                        {tickets.slice(0, 5).map((ticket) => (
                            <Box 
                                key={ticket.id} 
                                sx={{ 
                                    p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                                    transition: '0.2s', '&:hover': { bgcolor: '#f8fafc' }
                                }}
                            >
                                <Box display="flex" alignItems="center" gap={3}>
                                    <Box sx={{ bgcolor: '#f1f5f9', px: 2, py: 1, borderRadius: 3, textAlign: 'center', minWidth: '70px' }}>
                                        <Typography variant="caption" fontWeight="900" color="#94a3b8">מזהה</Typography>
                                        <Typography variant="body1" fontWeight="900" color="#475569">#{ticket.id}</Typography>
                                    </Box>
                                    <Box>
                                        <Typography variant="h6" fontWeight="800" sx={{ color: '#334155', mb: 0.5, lineHeight: 1.2 }}>
                                            {ticket.subject}
                                        </Typography>
                                        <Typography variant="body2" color="#64748b" fontWeight="500">
                                            נפתחה ב: {new Date(ticket.created_at).toLocaleDateString("he-IL")}
                                        </Typography>
                                    </Box>
                                </Box>
                                
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <Chip 
                                        label={ticket.status_name} 
                                        sx={{ 
                                            borderRadius: 2, fontWeight: '900', px: 1,
                                            bgcolor: ticket.status_name === 'סגור' ? '#f1f5f9' : '#e0f2fe',
                                            color: ticket.status_name === 'סגור' ? '#64748b' : '#0369a1',
                                        }} 
                                    />
                                    <IconButton 
                                        onClick={() => navigate(`/tickets/${ticket.id}`)}
                                        sx={{ 
                                            bgcolor: '#fff', border: '1px solid #e2e8f0',
                                            '&:hover': { bgcolor: '#1e293b', color: '#fff' }
                                        }}
                                    >
                                        <ArrowBackIosNewIcon sx={{ fontSize: '1rem' }} />
                                    </IconButton>
                                </Box>
                            </Box>
                        ))}
                    </Stack>
                    
                    {tickets.length > 5 && (
                        <Box sx={{ p: 2, textAlign: 'center', bgcolor: '#f8fafc', borderTop: '1px solid #edf2f7' }}>
                            <Button 
                                onClick={() => navigate('/tickets')} 
                                sx={{ fontWeight: 'bold', color: '#2563eb', textTransform: 'none' }}
                            >
                                לצפייה בכל ההיסטוריה ({tickets.length} פניות) ←
                            </Button>
                        </Box>
                    )}
                </Paper>
            )}
        </Container>
    );
};