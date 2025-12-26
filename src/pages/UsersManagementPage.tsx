import  { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchUsers } from '../store/userSlice';
import { 
    Container, Typography, Button, Paper, Table, TableBody, 
    TableCell, TableContainer, TableHead, TableRow, Chip, Box,
    Tabs, Tab, Card, Avatar
} from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import GroupIcon from '@mui/icons-material/Group';
import { AddUserDialog } from '../components/AddUserDialog'; 

export const UsersManagementPage = () => {
    const dispatch = useAppDispatch();
    const { users } = useAppSelector(state => state.users);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    const filteredUsers = users.filter(user => {
        if (filter === 'all') return true;
        return user.role === filter;
    });

    const getRoleColor = (role: string) => {
        switch(role) {
            case 'admin': return { bg: '#fee2e2', text: '#991b1b', border: '#f87171' }; // אדום עדין
            case 'agent': return { bg: '#dbeafe', text: '#1e40af', border: '#60a5fa' }; // כחול עדין
            case 'customer': return { bg: '#fef3c7', text: '#92400e', border: '#fbbf24' }; // צהוב/שמנת
            default: return { bg: '#f3f4f6', text: '#374151', border: '#d1d5db' };
        }
    };

    return (
        <Container maxWidth="xl" sx={{ py: 6 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={5}>
                <Box display="flex" alignItems="center" gap={2}>
                    <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                        <GroupIcon fontSize="large" />
                    </Avatar>
                    <Box>
                        <Typography variant="h4" fontWeight="800" sx={{ color: '#1a202c' }}>ניהול משתמשים</Typography>
                        <Typography variant="body2" color="textSecondary">ניהול הרשאות, תפקידים וגישה למערכת</Typography>
                    </Box>
                </Box>
                
                <Button 
                    variant="contained" 
                    size="large"
                    startIcon={<PersonAddIcon />} 
                    onClick={() => setIsDialogOpen(true)}
                    sx={{ 
                        borderRadius: 3, 
                        px: 4, 
                        py: 1.5,
                        boxShadow: '0 10px 15px -3px rgba(59, 130, 246, 0.3)',
                        textTransform: 'none',
                        fontWeight: 'bold'
                    }}
                >
                    הוסף משתמש חדש
                </Button>
            </Box>

            <Card sx={{ mb: 4, borderRadius: 4, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #edf2f7' }}>
                <Tabs 
                    value={filter} 
                    onChange={(_, newValue) => setFilter(newValue)}
                    sx={{ 
                        px: 2,
                        '& .MuiTab-root': { py: 2, fontWeight: 'bold', fontSize: '0.95rem' }
                    }}
                >
                    <Tab label={`הכל (${users.length})`} value="all" />
                    <Tab label="מנהלים (Admin)" value="admin" />
                    <Tab label="סוכנים (Agent)" value="agent" />
                    <Tab label="לקוחות (Customer)" value="customer" />
                </Tabs>
            </Card>

            <TableContainer component={Paper} sx={{ borderRadius: 4, boxShadow: '0 10px 25px rgba(0,0,0,0.05)', border: '1px solid #edf2f7' }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: "800", color: '#64748b' }}>מזהה</TableCell>
                            <TableCell sx={{ fontWeight: "800", color: '#64748b' }}>שם המשתמש</TableCell>
                            <TableCell sx={{ fontWeight: "800", color: '#64748b' }}>אימייל</TableCell>
                            <TableCell sx={{ fontWeight: "800", color: '#64748b' }}>תפקיד במערכת</TableCell>
                            <TableCell sx={{ fontWeight: "800", color: '#64748b' }}>תאריך הצטרפות</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredUsers.length > 0 ? filteredUsers.map((user) => {
                            const colors = getRoleColor(user.role);
                            return (
                                <TableRow key={user.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                    <TableCell sx={{ color: '#94a3b8', fontWeight: 500 }}>#{user.id}</TableCell>
                                    <TableCell>
                                        <Typography fontWeight="700" sx={{ color: '#1e293b' }}>{user.name}</Typography>
                                    </TableCell>
                                    <TableCell sx={{ color: '#475569' }}>{user.email}</TableCell>
                                    <TableCell>
                                        <Chip 
                                            label={user.role} 
                                            sx={{ 
                                                bgcolor: colors.bg, 
                                                color: colors.text, 
                                                borderColor: colors.border,
                                                fontWeight: 'bold',
                                                borderRadius: 2,
                                                textTransform: 'capitalize'
                                            }} 
                                            size="small" 
                                            variant="outlined"
                                        />
                                    </TableCell>
                                    <TableCell sx={{ color: '#64748b' }}>
                                        {user.created_at ? new Date(user.created_at).toLocaleDateString('he-IL') : '-'}
                                    </TableCell>
                                </TableRow>
                            );
                        }) : (
                            <TableRow>
                                <TableCell colSpan={5} align="center" sx={{ py: 10 }}>
                                    <Typography color="textSecondary">לא נמצאו משתמשים התואמים לסינון זה</Typography>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <AddUserDialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)} />
        </Container>
    );
};