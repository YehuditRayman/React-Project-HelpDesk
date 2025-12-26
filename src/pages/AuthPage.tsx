import React, { useEffect, useState } from 'react';
import { Container, Paper, Tabs, Tab, Box, Typography, Fade } from '@mui/material';
import { LoginPage } from './LoginPage';
import { RegisterPage } from './RegisterPage';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

export const AuthPage: React.FC = () => {
    const [tabValue, setTabValue] = useState(0);
    const navigate = useNavigate();
    const { user } = useAppSelector((state) => state.auth);

    useEffect(() => {
        if (user) {
            navigate('/dashboard', { replace: true });
        }
    }, [user, navigate]);

    const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue);
    };

    const themeColors = {
        gradientBg: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)', 
        cardBg: 'rgba(255, 255, 255, 0.95)', 
        primaryText: '#2d3748',
        secondaryText: '#718096',
        activeTab: '#4fd1c5', 
    };

    return (
        <Box sx={{
            minHeight: '80vh', 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'transparent', 
        }}>
            <Fade in={true} timeout={800}>
                <Container maxWidth="xs">
                    <Paper 
                        elevation={0} 
                        sx={{ 
                            borderRadius: '24px', 
                            overflow: 'hidden',
                            bgcolor: themeColors.cardBg,
                            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.08)',
                            border: '1px solid rgba(255,255,255,0.5)',
                            backdropFilter: 'blur(10px)'
                        }}
                    >
                        <Box sx={{ 
                            pt: 5, 
                            pb: 2, 
                            textAlign: 'center',
                            px: 3
                        }}>
                            <Typography variant="h4" sx={{ 
                                fontWeight: 800, 
                                color: themeColors.primaryText,
                                letterSpacing: '-0.5px',
                                mb: 1
                            }}>
                                HelpDesk
                            </Typography>
                            <Typography variant="body1" sx={{ color: themeColors.secondaryText }}>
                                מערכת מתקדמת לניהול קריאות שירות
                            </Typography>
                        </Box>

                        <Box sx={{ px: 4, mb: 2 }}>
                            <Tabs
                                value={tabValue}
                                onChange={handleTabChange}
                                variant="fullWidth"
                                sx={{
                                    '& .MuiTabs-indicator': {
                                        backgroundColor: themeColors.activeTab,
                                        height: '3px',
                                        borderRadius: '3px'
                                    }
                                }}
                            >
                                <Tab 
                                    label="התחברות" 
                                    sx={{ 
                                        fontWeight: 'bold', 
                                        fontSize: '1rem',
                                        color: tabValue === 0 ? themeColors.primaryText : themeColors.secondaryText,
                                        '&.Mui-selected': { color: themeColors.primaryText }
                                    }} 
                                />
                                <Tab 
                                    label="הרשמה" 
                                    sx={{ 
                                        fontWeight: 'bold', 
                                        fontSize: '1rem',
                                        color: tabValue === 1 ? themeColors.primaryText : themeColors.secondaryText,
                                        '&.Mui-selected': { color: themeColors.primaryText }
                                    }} 
                                />
                            </Tabs>
                        </Box>

                        <Box sx={{ 
                            p: 4, 
                            pt: 2,
                            backgroundColor: '#fafafa' 
                        }}>
                            {tabValue === 0 ? (
                                <LoginPage />
                            ) : (
                                <RegisterPage />
                            )}
                        </Box>
                    </Paper>
                </Container>
            </Fade>
        </Box>
    );
};