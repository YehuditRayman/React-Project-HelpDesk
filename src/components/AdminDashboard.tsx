import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  Container, Typography, Box, Button, Chip, Paper, Divider,
  FormControl, InputLabel, Select, MenuItem, Alert
} from "@mui/material";
import Grid from '@mui/material/Grid';

import AddIcon from '@mui/icons-material/Add';
import GroupIcon from '@mui/icons-material/Group';
import ListAltIcon from '@mui/icons-material/ListAlt';

import { updateTicket, selectFilteredTickets, fetchTickets } from "../store/ticketSlice";
import { fetchUsers, selectAgents } from "../store/userSlice";
import { AddStatusDialog } from "../components/AddStatusDialog";
import { AddPriorityDialog } from "../components/AddPriorityDialog";

const AdminDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { user } = useAppSelector(state => state.auth);
  const tickets = useAppSelector(selectFilteredTickets);
  const agents = useAppSelector(selectAgents);
  const { users } = useAppSelector(state => state.users);

  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);
  const [isPriorityDialogOpen, setIsPriorityDialogOpen] = useState(false);

  const unassignedTickets = tickets.filter(t => !t.assigned_to);

  useEffect(() => {
    if (users.length === 0) dispatch(fetchUsers());
    if (tickets.length === 0) dispatch(fetchTickets());
  }, [dispatch, users.length, tickets.length]);

  const handleAssign = (ticketId: number, agentId: number) => {
    dispatch(updateTicket({
      ticketId,
      data: { assigned_to: agentId }
    }));
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 12, mb: 4 }}>

      <Box display="flex" justifyContent="space-between" alignItems="center" mb={6} flexWrap="wrap" gap={2}>
        <Box>
          <Typography variant="h4" fontWeight="900" color="#1e293b">
            שלום, {user?.name}
          </Typography>
          <Typography variant="subtitle1" color="#64748b" fontWeight="500">
            מנהל מערכת - לוח בקרה
          </Typography>
        </Box>
        <Box display="flex" gap={1.5} flexWrap="wrap">
          <Button
            variant="outlined"
            startIcon={<AddIcon />}
            color="secondary"
            sx={{
              borderRadius: 2,
              fontWeight: 'bold',
              borderWidth: 2,
              '&:hover': { borderWidth: 2 }, 
              '& .MuiButton-startIcon': { marginLeft: 1.5 } 
            }}
            onClick={() => setIsStatusDialogOpen(true)}
          >
            ניהול סטטוסים
          </Button>

          <Button
            variant="outlined"
            startIcon={<AddIcon />}
            color="secondary"
            sx={{
              borderRadius: 2,
              fontWeight: 'bold',
              borderWidth: 2,
              '&:hover': { borderWidth: 2 },
              '& .MuiButton-startIcon': { marginLeft: 1.5 }
            }}
            onClick={() => setIsPriorityDialogOpen(true)}
          >
            ניהול דחיפויות
          </Button>

          <Button
            variant="contained"
            startIcon={<GroupIcon />}
            disableElevation
            sx={{
              borderRadius: 2,
              fontWeight: 'bold',
              bgcolor: '#475569',
              '&:hover': { bgcolor: '#334155' },
              '& .MuiButton-startIcon': { marginLeft: 1.5 }
            }}
            onClick={() => navigate('/admin/users')}
          >
            ניהול משתמשים
          </Button>

          <Button
            variant="contained"
            startIcon={<ListAltIcon />}
            disableElevation
            sx={{
              borderRadius: 2,
              fontWeight: 'bold',
              bgcolor: '#2563eb',
              '& .MuiButton-startIcon': { marginLeft: 1.5 }
            }}
            onClick={() => navigate('/tickets')}
          >
            לכל הטיקטים
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3} mb={6}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 5, border: '1px solid #edf2f7', bgcolor: '#fff' }}>
            <Typography variant="caption" color="#64748b" fontWeight="bold" sx={{ textTransform: 'uppercase' }}>ממתינות להקצאה</Typography>
            <Typography variant="h3" fontWeight="900" color="#f59e0b">{unassignedTickets.length}</Typography>
            <Box sx={{ mt: 1, height: 4, width: 40, bgcolor: '#f59e0b', borderRadius: 2 }} />
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 5, border: '1px solid #edf2f7', bgcolor: '#fff' }}>
            <Typography variant="caption" color="#64748b" fontWeight="bold" sx={{ textTransform: 'uppercase' }}>סוכנים פעילים</Typography>
            <Typography variant="h3" fontWeight="900" color="#2563eb">{agents.length}</Typography>
            <Box sx={{ mt: 1, height: 4, width: 40, bgcolor: '#2563eb', borderRadius: 2 }} />
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 5, border: '1px solid #edf2f7', bgcolor: '#fff' }}>
            <Typography variant="caption" color="#64748b" fontWeight="bold" sx={{ textTransform: 'uppercase' }}>סה"כ פניות במערכת</Typography>
            <Typography variant="h3" fontWeight="900" color="#1e293b">{tickets.length}</Typography>
            <Box sx={{ mt: 1, height: 4, width: 40, bgcolor: '#1e293b', borderRadius: 2 }} />
          </Paper>
        </Grid>
      </Grid>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight="900" color="#1e293b">פניות חדשות להקצאה</Typography>
        <Typography variant="body2" color="#64748b">שיוך סוכן לטיפול בפניות פתוחות שנכנסו למערכת</Typography>
      </Box>

      {unassignedTickets.length === 0 ? (
        <Alert severity="success" sx={{ borderRadius: 4, fontWeight: 'bold', bgcolor: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0' }} icon={false}>
          מעולה! כל הפניות מוקצות כרגע לסוכנים.
        </Alert>
      ) : (
        <Grid container spacing={3}>
          {unassignedTickets.map((ticket) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={ticket.id}>
              <Paper elevation={0} sx={{
                p: 3, borderRadius: 6, border: '1px solid #edf2f7', bgcolor: '#fff',
                height: '100%', transition: '0.3s',
                '&:hover': { boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }
              }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Chip
                    label={ticket.priority_name}
                    size="small"
                    sx={{ fontWeight: '900', borderRadius: 2, bgcolor: '#fef2f2', color: '#ef4444', border: 'none' }}
                  />
                  <Typography variant="caption" fontWeight="bold" color="#94a3b8">#{ticket.id}</Typography>
                </Box>

                <Typography variant="h6" fontWeight="800" color="#334155" gutterBottom sx={{ lineHeight: 1.3 }}>
                  {ticket.subject}
                </Typography>

                <Typography variant="body2" color="#64748b" mb={3}>
                  לקוח: <strong>{ticket.created_by_name || 'אורח'}</strong>
                </Typography>

                <Divider sx={{ mb: 3, borderStyle: 'dashed' }} />

                <FormControl fullWidth size="small">
                  <InputLabel sx={{ fontWeight: 'bold' }}>הקצאה לסוכן</InputLabel>
                  <Select
                    label="הקצאה לסוכן"
                    value={ticket.assigned_to || ""}
                    onChange={(e) => handleAssign(ticket.id, Number(e.target.value))}
                    sx={{ borderRadius: 3, fontWeight: 'bold', bgcolor: '#f8fafc' }}
                  >
                    <MenuItem value="" disabled>בחר סוכן מהרשימה</MenuItem>
                    {agents.map(agent => (
                      <MenuItem key={agent.id} value={agent.id} sx={{ fontWeight: '600' }}>{agent.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}

      <AddStatusDialog open={isStatusDialogOpen} onClose={() => setIsStatusDialogOpen(false)} />
      <AddPriorityDialog open={isPriorityDialogOpen} onClose={() => setIsPriorityDialogOpen(false)} />

    </Container>
  );
};

export default AdminDashboard;