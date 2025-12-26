import React from 'react';
import {  Typography, Box} from '@mui/material';
import { Outlet } from 'react-router-dom';

const colors = {
    primary: '#5E81AC',
    background: '#F0F4F8',
    text: '#2E3440',
    white: '#ffffff',
    accent: '#88C0D0'
};

const Layout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            bgcolor: colors.background,
        }}>

            <Box sx={{ flexGrow: 1, py: 4, px: 2 }}>
                <Box sx={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                    {children || <Outlet />}
                </Box>
            </Box>

            <Box component="footer" sx={{
                py: 3,
                bgcolor: colors.white,
                textAlign: 'center',
                borderTop: '1px solid rgba(0,0,0,0.05)'
            }}>
                <Typography variant="body2" color="text.secondary">
                    כל הזכויות שמורות ל-YEHUDIT RAYMAN © {new Date().getFullYear()}
                </Typography>
            </Box>
        </Box>
    );
};

export default Layout;