import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchTicketById, addComment, updateTicket } from "../store/ticketSlice";

import {
    Container, Typography, Box, TextField, IconButton,
    Paper, Divider, CircularProgress, Alert, Avatar, Stack, Chip, Select, MenuItem, FormControl
} from "@mui/material";

import SendIcon from '@mui/icons-material/Send';
import InfoIcon from '@mui/icons-material/Info';
import ForumIcon from '@mui/icons-material/Forum';
import type { TicketPayload } from "../types/models";

const formatDate = (dateString?: string) => {
    if (!dateString) return "עכשיו";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "עכשיו";
    return new Intl.DateTimeFormat('he-IL', {
        dateStyle: 'short',
        timeStyle: 'short'
    }).format(date);
};

export const TicketDetailsPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const [commentText, setCommentText] = useState("");
    const messagesEndRef = useRef<null | HTMLDivElement>(null);
    const { statuses } = useAppSelector(state => state.config);
    const { selectedTicket, loading, error } = useAppSelector(state => state.ticket);
    const { user } = useAppSelector(state => state.auth);


    useEffect(() => {
        if (id) {
            dispatch(fetchTicketById({ ticketId: Number(id) }));
        }
    }, [id, dispatch]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [selectedTicket?.comments]);

    const handleStatusChange = async (newStatusId: Partial<TicketPayload>) => {
        if (id) {
            await dispatch(updateTicket({
                ticketId: Number(id),
                data: newStatusId
            }));
        }
    };
    const handleSendComment = async () => {
        if (!commentText.trim() || !id) return;
        await dispatch(addComment({ ticketId: Number(id), content: commentText }));
        setCommentText("");
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendComment();
        }
    };

    if (loading) return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;
    if (error) return <Container sx={{ mt: 5 }}><Alert severity="error">{error}</Alert></Container>;
    if (!selectedTicket) return <Container sx={{ mt: 5 }}><Alert severity="warning">הטיקט לא נמצא</Alert></Container>;

    
    return (
    <Container maxWidth="xl" sx={{ mt: 12, mb: 4 }}>
      <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', md: '380px 1fr' }, 
          gap: 3, 
          height: '70vh', 
          alignItems: 'stretch' 
      }}>
        
        <Paper elevation={0} sx={{ 
            p: 3, 
            borderRadius: 6, 
            bgcolor: '#fff', 
            border: '1px solid #edf2f7',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
        }}>
            <Box display="flex" alignItems="center" mb={2} gap={1.5}>
                <Avatar sx={{ bgcolor: '#e0f2fe', width: 40, height: 40 }}>
                    <InfoIcon sx={{ color: '#0284c7' }} />
                </Avatar>
                <Typography variant="h6" fontWeight="900" color="#1e293b">פרטי הפנייה</Typography>
            </Box>
            
            <Divider sx={{ mb: 3 }} />
            
            <Box sx={{ flex: 1, overflowY: 'auto', pr: 1 }}>
                <Stack spacing={3}>
                    <Box>
                        <Typography variant="caption" color="textSecondary" fontWeight="bold" sx={{ textTransform: 'uppercase', ml: 1 }}>נושא</Typography>
                        <Typography variant="body1" fontWeight="700" color="#334155">{selectedTicket.subject}</Typography>
                    </Box>

                    <Box>
                        <Typography variant="caption" color="textSecondary" fontWeight="bold" sx={{ textTransform: 'uppercase', ml: 1 }}>תיאור המקרה</Typography>
                        <Typography variant="body2" sx={{ bgcolor: '#f8fafc', p: 2, borderRadius: 3, border: '1px solid #e2e8f0', color: '#475569', lineHeight: 1.6 }}>
                            {selectedTicket.description}
                        </Typography>
                    </Box>

                    <Box display="flex" gap={2}>
                        <Box flex={1}>
                            <Typography variant="caption" color="textSecondary" fontWeight="bold" sx={{ display: 'block', mb: 0.5 }}>סטטוס פנייה</Typography>
                            {(user?.role === 'admin' || user?.role === 'agent') ? (
                                <FormControl fullWidth size="small">
                                    <Select
                                        value={selectedTicket.status_id}
                                        onChange={(e) => handleStatusChange({status_id: Number(e.target.value)})}
                                        sx={{ 
                                            fontWeight: 'bold', 
                                            borderRadius: 2, 
                                            bgcolor: '#f8fafc',
                                            '& .MuiSelect-select': { py: 0.5 } 
                                        }}
                                    >
                                        {statuses.map((s) => (
                                            <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            ) : (
                                <Chip 
                                    label={selectedTicket.status_name} 
                                    size="small" 
                                    color="primary" 
                                    sx={{ fontWeight: 'bold', borderRadius: 2, width: '100%' }} 
                                />
                            )}
                        </Box>
                        <Box flex={1}>
                            <Typography variant="caption" color="textSecondary" fontWeight="bold" sx={{ display: 'block', mb: 0.5 }}>דחיפות</Typography>
                            <Chip 
                                label={selectedTicket.priority_name} 
                                size="small" 
                                variant="outlined" 
                                color="error" 
                                sx={{ fontWeight: 'bold', borderRadius: 2, width: '100%' }} 
                            />
                        </Box>
                    </Box>

                    <Divider />
                    
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Box>
                            <Typography variant="caption" color="textSecondary" display="block">מאת</Typography>
                            <Typography variant="body2" fontWeight="700">{selectedTicket.created_by_name || 'מערכת'}</Typography>
                        </Box>
                        <Box textAlign="left">
                            <Typography variant="caption" color="textSecondary" display="block">נפתח ב-</Typography>
                            <Typography variant="body2" fontWeight="700">{formatDate(selectedTicket.created_at)}</Typography>
                        </Box>
                    </Box>
                </Stack>
            </Box>
        </Paper>

        <Paper 
            elevation={0} 
            sx={{ 
                display: 'flex', 
                flexDirection: 'column',
                borderRadius: 6,
                overflow: 'hidden',
                bgcolor: '#fff',
                border: '1px solid #edf2f7'
            }}
        >
            <Box sx={{ p: 2.5, bgcolor: '#f8fafc', borderBottom: '1px solid #edf2f7', display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <ForumIcon sx={{ color: '#64748b' }} fontSize="small" />
                <Typography variant="subtitle1" fontWeight="900" color="#1e293b">התכתבות</Typography>
            </Box>

            <Box sx={{ 
                flex: 1, 
                overflowY: 'auto', 
                p: 3, 
                bgcolor: '#f8fafc', 
                display: 'flex',
                flexDirection: 'column',
                backgroundImage: 'radial-gradient(#e2e8f0 0.5px, transparent 0.5px)',
                backgroundSize: '20px 20px'
            }}>
                {selectedTicket.comments?.map((comment) => {
                    const isMe = user?.id === comment.author_id;
                    return (
                        <Box key={comment.id} sx={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start', mb: 3 }}>
                            <Box sx={{ maxWidth: '75%' }}>
                                <Paper sx={{ 
                                    p: 2, 
                                    bgcolor: isMe ? '#fef08a' : '#e0f2fe', 
                                    color: '#1e293b',
                                    borderRadius: isMe ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                                    border: isMe ? '1px solid #facc15' : '1px solid #bae6fd'
                                }}>
                                    {!isMe && (
                                        <Typography variant="caption" sx={{ fontWeight: '900', display: 'block', mb: 0.5, color: '#0369a1' }}>
                                            {comment.author_name}
                                        </Typography>
                                    )}
                                    <Typography variant="body2" sx={{ lineHeight: 1.6, fontWeight: 500 }}>
                                        {comment.content}
                                    </Typography>
                                    <Typography variant="caption" sx={{ fontSize: '0.65rem', display: 'block', textAlign: 'left', mt: 1, opacity: 0.6, fontWeight: 'bold' }}>
                                        {formatDate(comment.created_at)}
                                    </Typography>
                                </Paper>
                            </Box>
                        </Box>
                    );
                })}
                <div ref={messagesEndRef} />
            </Box>

            <Box sx={{ p: 2.5, bgcolor: '#fff', borderTop: '1px solid #edf2f7' }}>
                <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1.5, 
                    bgcolor: '#f1f5f9', 
                    borderRadius: 5, 
                    px: 2.5,
                    border: '1px solid #e2e8f0'
                }}>
                    <TextField
                        fullWidth
                        placeholder="כתוב הודעה כאן..."
                        variant="standard"
                        InputProps={{ disableUnderline: true }}
                        sx={{ py: 1.5 }}
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        multiline
                        maxRows={3}
                    />
                    <IconButton 
                        onClick={handleSendComment}
                        disabled={!commentText.trim()}
                        sx={{ 
                            bgcolor: commentText.trim() ? '#2563eb' : 'transparent',
                            color: commentText.trim() ? '#fff' : '#cbd5e0',
                            '&:hover': { bgcolor: '#1d4ed8' },
                            transition: '0.2s'
                        }}
                        size="small"
                    >
                        <SendIcon fontSize="small" />
                    </IconButton>
                </Box>
            </Box>
        </Paper>
      </Box>
    </Container>
  );
};