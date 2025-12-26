import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { logout } from "../store/authSlice";
import { Box, Typography, Container, Paper, Avatar, Tooltip, IconButton, Stack } from "@mui/material";
import LogoutIcon from '@mui/icons-material/Logout';

const Navbar: React.FC = () => {
    const { user } = useAppSelector(state => state.auth);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    if (!user) return null;

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    const navLinkStyle = ({ isActive }: { isActive: boolean }) => ({
        textDecoration: 'none',
        color: isActive ? '#2563eb' : '#64748b',
        fontWeight: isActive ? '800' : '600',
        padding: '10px 20px',
        borderRadius: '12px',
        backgroundColor: isActive ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        fontSize: '0.95rem',
        display: 'flex',
        alignItems: 'center',
        '&:hover': {
            backgroundColor: 'rgba(37, 99, 235, 0.04)',
            color: '#2563eb'
        }
    });

    return (
        <Box sx={{ 
            position: 'fixed', 
            top: 20, 
            left: 0, 
            right: 0, 
            zIndex: 1100,
            px: 2 
        }}>
            <Paper 
                elevation={0} 
                sx={{ 
                    maxWidth: '1400px',
                    margin: '0 auto',
                    borderRadius: '20px',
                    backdropFilter: 'blur(12px)',
                    bgcolor: 'rgba(255, 255, 255, 0.85)',
                    border: '1px solid rgba(226, 232, 240, 0.8)',
                    boxShadow: '0 4px 20px -5px rgba(0, 0, 0, 0.05)',
                    py: 1
                }}
            >
                <Container maxWidth="xl" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography 
                            variant="h5" 
                            sx={{ 
                                fontWeight: '900', 
                                background: 'linear-gradient(45deg, #2563eb, #7c3aed)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                mr: 4,
                                letterSpacing: '-0.5px'
                            }}
                        >
                            HelpDesk
                        </Typography>
                        
                        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
                            <NavLink to="/dashboard" style={navLinkStyle}>דשבורד</NavLink>
                            <NavLink to="/tickets" style={navLinkStyle}>פניות</NavLink>
                            {user.role === "admin" && (
                                <NavLink to="/UsersManagementPage" style={navLinkStyle}>ניהול משתמשים</NavLink>
                            )}
                            {user.role === "customer" && (
                                <NavLink to="/tickets/new" style={navLinkStyle}>פנייה חדשה</NavLink>
                            )}
                        </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ 
                            bgcolor: '#f8fafc', 
                            py: 0.8, 
                            px: 2, 
                            borderRadius: '15px',
                            border: '1px solid #f1f5f9'
                        }}>
                            <Box sx={{ textAlign: 'right' }}>
                                <Typography variant="caption" sx={{ color: '#64748b', display: 'block', fontWeight: 'bold' }}>
                                    שלום,
                                </Typography>
                                <Typography variant="body2" sx={{ fontWeight: '800', color: '#1e293b' }}>
                                    {user.name}
                                </Typography>
                            </Box>
                            <Avatar sx={{ 
                                bgcolor: '#2563eb', 
                                width: 36, 
                                height: 36, 
                                fontSize: '1rem',
                                fontWeight: 'bold',
                                boxShadow: '0 2px 10px rgba(37, 99, 235, 0.2)'
                            }}>
                                {user.name.charAt(0)}
                            </Avatar>
                        </Stack>

                        <Tooltip title="התנתקות">
                            <IconButton 
                                onClick={handleLogout}
                                sx={{ 
                                    color: '#ef4444', 
                                    bgcolor: '#fff1f2',
                                    borderRadius: '12px',
                                    transition: 'all 0.2s',
                                    '&:hover': { bgcolor: '#fecdd3', transform: 'translateY(-2px)' }
                                }}
                            >
                                <LogoutIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </Box>

                </Container>
            </Paper>
        </Box>
    );
};

export default Navbar;