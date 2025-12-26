import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchTickets, updateTicket, selectFilteredTickets } from "../store/ticketSlice";
import { selectAgents, fetchUsers } from "../store/userSlice";
import {
  Container, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Select, MenuItem,
  Chip, IconButton, Tooltip, TextField, FormControl,
  InputLabel, InputAdornment, Box, CircularProgress, Alert,
  Avatar, Card, Stack,
  Button
} from "@mui/material";
import Grid from "@mui/material/Grid"; 
import VisibilityIcon from "@mui/icons-material/Visibility";
import SearchIcon from "@mui/icons-material/Search";
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import FilterListIcon from '@mui/icons-material/FilterList';

const TicketsPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const tickets = useAppSelector(selectFilteredTickets);
  const agents = useAppSelector(selectAgents);
  const { loading, error } = useAppSelector((state) => state.ticket);
  const { user } = useAppSelector((state) => state.auth);
  const { statuses } = useAppSelector((state) => state.config);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    dispatch(fetchTickets());
    if (user?.role === 'admin') {
      dispatch(fetchUsers());
    }
  }, [dispatch, user]);

  const displayedTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesSearch =
        ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.id.toString().includes(searchTerm);

      const matchesStatus =
        statusFilter === "all" || ticket.status_id === Number(statusFilter);

      return matchesSearch && matchesStatus;
    });
  }, [tickets, searchTerm, statusFilter]);

  const handleStatusChange = (ticketId: number, statusId: number) => {
    dispatch(updateTicket({ ticketId, data: { status_id: statusId } }));
  };

  const handleAgentChange = (ticketId: number, agentId: number) => {
    dispatch(updateTicket({ ticketId, data: { assigned_to: agentId } }));
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="80vh">
        <CircularProgress size={60} color="primary" />
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 6 }}>

      <Box display="flex" justifyContent="space-between" alignItems="center" mb={5}>
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56, boxShadow: 3 }}>
            <ConfirmationNumberIcon fontSize="large" />
          </Avatar>
          <Box>
            <Typography variant="h4" fontWeight="800" sx={{ color: '#1a202c' }}>
              ניהול פניות שירות
            </Typography>
            <Typography variant="body2" color="textSecondary">
              מעקב, ניהול ותגובה לפניית לקוחות בזמן אמת
            </Typography>
          </Box>
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

      <Card sx={{ p: 3, mb: 4, borderRadius: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #edf2f7' }}>
        <Grid container spacing={3} alignItems="center">
          <Grid size={{ xs: 12, md: 5 }}>
            <TextField
              fullWidth
              placeholder="חפש לפי נושא או מספר פנייה..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              variant="outlined"
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3, bgcolor: '#f8fafc' } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'primary.main' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <FormControl fullWidth>
              <InputLabel id="status-filter-label">סנן לפי סטטוס</InputLabel>
              <Select
                labelId="status-filter-label"
                value={statusFilter}
                label="סנן לפי סטטוס"
                onChange={(e) => setStatusFilter(e.target.value)}
                sx={{ borderRadius: 3, bgcolor: '#f8fafc' }}
                startAdornment={<FilterListIcon sx={{ mr: 1, color: 'action.active' }} />}
              >
                <MenuItem value="all">
                  <strong>כל הסטטוסים</strong>
                </MenuItem>
                {/* מיפוי דינמי של כל הסטטוסים מה-Slice */}
                {statuses && statuses.map((s) => (
                  <MenuItem key={s.id} value={s.id.toString()}>
                    {s.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, md: 3 }} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography variant="subtitle1" fontWeight="600" color="textSecondary">
              נמצאו <span style={{ color: '#1976d2' }}>{displayedTickets.length}</span> פניות
            </Typography>
          </Grid>
        </Grid>
      </Card>

      <TableContainer component={Paper} sx={{ borderRadius: 4, boxShadow: '0 10px 30px rgba(0,0,0,0.04)', border: '1px solid #edf2f7', overflow: 'hidden' }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell sx={{ bgcolor: '#f8fafc', fontWeight: "800", color: '#64748b' }}>מזהה</TableCell>
              <TableCell sx={{ bgcolor: '#f8fafc', fontWeight: "800", color: '#64748b' }}>נושא הפנייה</TableCell>
              <TableCell sx={{ bgcolor: '#f8fafc', fontWeight: "800", color: '#64748b' }}>סטטוס</TableCell>
              {user?.role === "admin" && (
                <TableCell sx={{ bgcolor: '#f8fafc', fontWeight: "800", color: '#64748b' }}>סוכן מטפל</TableCell>
              )}
              <TableCell sx={{ bgcolor: '#f8fafc', fontWeight: "800", color: '#64748b' }}>תאריך</TableCell>
              <TableCell align="center" sx={{ bgcolor: '#f8fafc', fontWeight: "800", color: '#64748b' }}>פעולות</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {displayedTickets.map((ticket) => (
              <TableRow key={ticket.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>#{ticket.id}</TableCell>
                <TableCell>
                  <Typography fontWeight="700" sx={{ color: '#1e293b' }}>{ticket.subject}</Typography>
                </TableCell>
                <TableCell>
                  {user?.role === "customer" ? (
                    <Chip
                      label={ticket.status_name}
                      sx={{ fontWeight: 'bold', borderRadius: 2, bgcolor: '#e0f2fe', color: '#0369a1', border: '1px solid #7dd3fc' }}
                      size="small"
                    />
                  ) : (
                    <Select
                      value={ticket.status_id}
                      size="small"
                      onChange={(e) => handleStatusChange(ticket.id, Number(e.target.value))}
                      sx={{ minWidth: 140, borderRadius: 2, bgcolor: '#fff' }}
                    >
                      {statuses.map((s) => (
                        <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
                      ))}
                    </Select>
                  )}
                </TableCell>

                {user?.role === "admin" && (
                  <TableCell>
                    <Select
                      value={ticket.assigned_to || ""}
                      size="small"
                      displayEmpty
                      onChange={(e) => handleAgentChange(ticket.id, Number(e.target.value))}
                      sx={{ minWidth: 160, borderRadius: 2 }}
                    >
                      <MenuItem value=""><em>ללא הקצאה</em></MenuItem>
                      {agents.map((agent) => (
                        <MenuItem key={agent.id} value={agent.id}>{agent.name}</MenuItem>
                      ))}
                    </Select>
                  </TableCell>
                )}

                <TableCell sx={{ color: '#64748b' }}>
                  {new Date(ticket.created_at).toLocaleDateString("he-IL")}
                </TableCell>

                <TableCell align="center">
                  <Tooltip title="פתיחת פנייה">
                    <IconButton
                      sx={{
                        bgcolor: '#eff6ff',
                        color: 'primary.main',
                        '&:hover': { bgcolor: 'primary.main', color: '#fff' }
                      }}
                      onClick={() => navigate(`/tickets/${ticket.id}`)}
                    >
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {displayedTickets.length === 0 && (
          <Stack alignItems="center" spacing={2} p={10}>
            <Typography variant="h6" color="textSecondary">לא נמצאו פניות התואמות לחיפוש</Typography>
            <Button variant="text" onClick={() => { setSearchTerm(""); setStatusFilter("all"); }}>נקה מסננים</Button>
          </Stack>
        )}
      </TableContainer>
    </Container>
  );
};

export default TicketsPage;