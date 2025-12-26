import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import {
  Container, Typography, Box, Button, Chip, Paper,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow
} from "@mui/material";
import Grid from '@mui/material/Grid'; 

import { selectFilteredTickets } from "../store/ticketSlice";

const AgentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAppSelector(state => state.auth);
  const { statuses } = useAppSelector(state => state.config);

  const myTickets = useAppSelector(selectFilteredTickets);

  const ticketsByStatus = statuses.map(status => {
    const count = myTickets.filter(t => t.status_id === status.id).length;
    return { name: status.name, count, id: status.id };
  });

  const recentTickets = [...myTickets]
    .sort((a, b) => new Date(b.created_at || "").getTime() - new Date(a.created_at || "").getTime())
    .slice(0, 5);

  return (
    <Container maxWidth="xl" sx={{ mt: 12, mb: 6 }}>
      
      <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <Box>
          <Typography variant="h4" fontWeight="900" color="#1e293b">
            שלום, {user?.name}
          </Typography>
          <Typography variant="subtitle1" color="#64748b" fontWeight="500">
            לוח הבקרה האישי שלך לניהול פניות
          </Typography>
        </Box>
        <Button
          variant="contained"
          disableElevation
          size="large"
          sx={{ borderRadius: 3, fontWeight: 'bold', bgcolor: '#2563eb', px: 4 }}
          onClick={() => navigate("/tickets")}
        >
          לכל הטיקטים שלי
        </Button>
      </Box>

      <Grid container spacing={3} mb={8}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 5, border: '1px solid #edf2f7', bgcolor: '#fff' }}>
            <Typography variant="caption" color="#64748b" fontWeight="bold" sx={{ textTransform: 'uppercase' }}>פניות בטיפולך</Typography>
            <Typography variant="h3" fontWeight="900" color="#2563eb">{myTickets.length}</Typography>
            <Box sx={{ mt: 1, height: 4, width: 40, bgcolor: '#2563eb', borderRadius: 2 }} />
          </Paper>
        </Grid>

        {ticketsByStatus.slice(0, 2).map((stat, index) => (
          <Grid key={stat.id} size={{ xs: 12, md: 4 }}>
            <Paper elevation={0} sx={{ p: 3, borderRadius: 5, border: '1px solid #edf2f7', bgcolor: '#fff' }}>
              <Typography variant="caption" color="#64748b" fontWeight="bold" sx={{ textTransform: 'uppercase' }}>{stat.name}</Typography>
              <Typography variant="h3" fontWeight="900" color={index === 0 ? "#f59e0b" : "#10b981"}>
                {stat.count}
              </Typography>
              <Box sx={{ mt: 1, height: 4, width: 40, bgcolor: index === 0 ? "#f59e0b" : "#10b981", borderRadius: 2 }} />
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight="900" color="#1e293b">פניות אחרונות</Typography>
        <Typography variant="body2" color="#64748b">חמש הפניות האחרונות שהוקצו אליך או עודכנו</Typography>
      </Box>

      <TableContainer 
        component={Paper} 
        elevation={0} 
        sx={{ 
          borderRadius: 6, 
          border: '1px solid #edf2f7',
          overflow: 'hidden'
        }}
      >
        <Table>
          <TableHead sx={{ bgcolor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: '#64748b' }}>#</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#64748b' }}>נושא הפנייה</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#64748b' }}>שם הלקוח</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#64748b' }}>דחיפות</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#64748b' }}>סטטוס</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#64748b' }}>תאריך</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {recentTickets.length > 0 ? (
              recentTickets.map(row => (
                <TableRow
                  key={row.id}
                  hover
                  sx={{
                    cursor: "pointer",
                    "&:last-child td, &:last-child th": { border: 0 },
                    transition: '0.2s'
                  }}
                  onClick={() => navigate(`/tickets/${row.id}`)}
                >
                  <TableCell sx={{ color: '#94a3b8', fontWeight: 'bold' }}>{row.id}</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: '#334155' }}>
                    {row.subject}
                  </TableCell>
                  <TableCell color="#475569">
                    {row.created_by_name || "אורח"}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={row.priority_name}
                      size="small"
                      sx={{ 
                        fontWeight: '800', 
                        borderRadius: 2,
                        bgcolor: row.priority_name.includes("High") || row.priority_name.includes("Urgent") ? '#fef2f2' : '#f1f5f9',
                        color: row.priority_name.includes("High") || row.priority_name.includes("Urgent") ? '#ef4444' : '#64748b',
                        border: 'none'
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={row.status_name}
                      size="small"
                      sx={{ 
                        fontWeight: '800', 
                        borderRadius: 2,
                        bgcolor: '#e0f2fe',
                        color: '#0369a1'
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: '#64748b', fontSize: '0.85rem' }}>
                    {new Date(row.created_at).toLocaleDateString("he-IL")}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                  <Typography color="#94a3b8" fontWeight="bold">
                    אין פניות פעילות להצגה כרגע
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default AgentDashboard;