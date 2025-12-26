import React from 'react';
import { Box, Typography, Button, Container, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <Container maxWidth="md">
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '80vh',
                    textAlign: 'center',
                    gap: 3
                }}
            >
                <Box
                    sx={{
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2
                    }}
                >
                    <Typography 
                        sx={{ 
                            fontSize: { xs: '80px', md: '120px' },
                            lineHeight: 1,
                            mb: -2,
                            filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))'
                        }}
                    >
                        😕
                    </Typography>

                    <Typography
                        variant="h1"
                        sx={{
                            fontSize: { xs: '100px', md: '160px' },
                            fontWeight: '900',
                            color: '#f1f5f9', 
                            letterSpacing: '-5px',
                            userSelect: 'none'
                        }}
                    >
                    </Typography>
                </Box>

                <Stack spacing={1.5} alignItems="center">
                    <Box sx={{ 
                        bgcolor: '#fee2e2', 
                        color: '#ef4444', 
                        px: 2, 
                        py: 0.5, 
                        borderRadius: '20px', 
                        fontSize: '0.85rem', 
                        fontWeight: 'bold',
                        mb: 1
                    }}>
                        Error 404
                    </Box>

                    <Typography variant="h4" fontWeight="900" color="#1e293b">
                        אופס! הדף לא נמצא
                    </Typography>
                    
                    <Typography variant="body1" color="textSecondary" sx={{ maxWidth: '400px', lineHeight: 1.6 }}>
                        נראה שהגעת לכתובת שאינה קיימת. אל דאגה, אפשר תמיד לחזור להתחלה.
                    </Typography>
                </Stack>

                <Box sx={{ mt: 3 }}>
                    <Button
                        variant="contained"
                        size="large"
                        onClick={() => navigate('/dashboard')}
                        sx={{
                            borderRadius: '16px',
                            px: 5,
                            py: 1.8,
                            fontWeight: '800',
                            textTransform: 'none',
                            bgcolor: '#2563eb',
                            boxShadow: '0 10px 20px -5px rgba(37, 99, 235, 0.4)',
                            transition: 'all 0.3s',
                            '&:hover': {
                                bgcolor: '#1d4ed8',
                                transform: 'translateY(-3px)',
                                boxShadow: '0 15px 25px -5px rgba(37, 99, 235, 0.5)',
                            }
                        }}
                    >
                        חזרה לדף הבית
                    </Button>
                </Box>
            </Box>
        </Container>
    );
};

export default NotFoundPage;