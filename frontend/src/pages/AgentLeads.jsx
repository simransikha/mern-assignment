
import { useEffect, useState } from 'react';
import { Container, Typography, Paper, List, ListItem, ListItemText, Avatar, ListItemAvatar, Select, MenuItem, InputLabel, FormControl, TextField, CircularProgress, Box } from '@mui/material';
import GroupWorkIcon from '@mui/icons-material/GroupWork';
import PersonIcon from '@mui/icons-material/Person';
import SearchIcon from '@mui/icons-material/Search';
import { listAgentsApi } from '../api/agents';
import { getLeadsByAgentApi } from '../api/leads';

export default function AgentLeads() {
	const [agents, setAgents] = useState([]);
	const [selectedAgent, setSelectedAgent] = useState('');
	const [leads, setLeads] = useState([]);
	const [loading, setLoading] = useState(false);
	const [search, setSearch] = useState('');

	useEffect(() => {
		async function fetchAgents() {
			const { data } = await listAgentsApi();
			setAgents(data);
		}
		fetchAgents();
	}, []);

	useEffect(() => {
		async function fetchLeads() {
			if (!selectedAgent) return setLeads([]);
			setLoading(true);
			try {
				const { data } = await getLeadsByAgentApi(selectedAgent);
				setLeads(data);
			} finally {
				setLoading(false);
			}
		}
		fetchLeads();
	}, [selectedAgent]);

	const filteredLeads = leads.filter(l =>
		l.firstName.toLowerCase().includes(search.toLowerCase()) ||
		l.phone.includes(search)
	);

	return (
		<Container maxWidth="md">
			<Paper elevation={2} sx={{ p: 4, mt: 6 }}>
				<Typography variant="h3" align="center" gutterBottom color="primary">
					<GroupWorkIcon sx={{ mr: 1, fontSize: 32 }} /> Agent Leads
				</Typography>
				<Box sx={{ mb: 3, display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
					<FormControl sx={{ minWidth: 200 }}>
						<InputLabel id="agent-select-label">Select Agent</InputLabel>
						<Select
							labelId="agent-select-label"
							value={selectedAgent}
							label="Select Agent"
							onChange={e => setSelectedAgent(e.target.value)}
						>
							<MenuItem value=""><em>None</em></MenuItem>
							{agents.map(agent => (
								<MenuItem key={agent._id} value={agent._id}>{agent.name} ({agent.email})</MenuItem>
							))}
						</Select>
					</FormControl>
					<TextField
						label="Search Leads"
						variant="outlined"
						value={search}
						onChange={e => setSearch(e.target.value)}
						InputProps={{ startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} /> }}
						sx={{ minWidth: 200 }}
					/>
				</Box>
				{loading ? (
					<Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
						<CircularProgress />
					</Box>
				) : (
					<List>
						{filteredLeads.length === 0 ? (
							<Typography align="center" color="text.secondary" sx={{ mt: 2 }}>
								No leads found for this agent.
							</Typography>
						) : filteredLeads.map(lead => (
							<ListItem key={lead._id} divider>
								<ListItemAvatar>
									<Avatar sx={{ bgcolor: 'secondary.main' }}>
										<PersonIcon />
									</Avatar>
								</ListItemAvatar>
								<ListItemText
									primary={lead.firstName}
									secondary={`Phone: ${lead.phone} | Batch: ${lead.batch || ''}`}
								/>
							</ListItem>
						))}
					</List>
				)}
			</Paper>
		</Container>
	);
}
