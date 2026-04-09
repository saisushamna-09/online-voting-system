import React from 'react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useVoting } from '../context/VotingContext';
import { getNetVotes, sortProjectsByVotes } from '../utils/helpers';
import '../styles/components.css';

const AnalyticsDashboard = () => {
  const { projects } = useVoting();

  // Prepare data for top projects chart
  const topProjects = sortProjectsByVotes(projects).slice(0, 5).map((p) => ({
    title: p.title.substring(0, 15) + (p.title.length > 15 ? '...' : ''),
    netVotes: getNetVotes(p),
    upvotes: p.votes.upvotes,
    downvotes: p.votes.downvotes,
  }));

  // Prepare data for category distribution
  const categoryData = {};
  projects.forEach((p) => {
    categoryData[p.category] = (categoryData[p.category] || 0) + 1;
  });
  const categoryChart = Object.entries(categoryData).map(([name, value]) => ({
    name,
    value,
  }));

  // Prepare data for voting trend (simulated)
  const votingTrend = projects.map((p, idx) => ({
    name: `P${idx + 1}`,
    upvotes: p.votes.upvotes,
    downvotes: p.votes.downvotes,
  }));

  const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'];

  const stats = {
    totalProjects: projects.length,
    totalVotes: projects.reduce((sum, p) => sum + p.votes.upvotes + p.votes.downvotes, 0),
    avgVotesPerProject: Math.round(
      projects.reduce((sum, p) => sum + p.votes.upvotes + p.votes.downvotes, 0) /
        (projects.length || 1)
    ),
  };

  return (
    <div className="analytics-dashboard">
      <h2>Voting Analytics</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h4>Total Projects</h4>
          <p className="stat-value">{stats.totalProjects}</p>
        </div>
        <div className="stat-card">
          <h4>Total Votes</h4>
          <p className="stat-value">{stats.totalVotes}</p>
        </div>
        <div className="stat-card">
          <h4>Avg Votes/Project</h4>
          <p className="stat-value">{stats.avgVotesPerProject}</p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-container">
          <h3>Top Projects by Net Votes</h3>
          {topProjects.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topProjects}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="title" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="upvotes" stackId="a" fill="#4ECDC4" />
                <Bar dataKey="downvotes" stackId="a" fill="#FF6B6B" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-data">No projects yet</p>
          )}
        </div>

        <div className="chart-container">
          <h3>Projects by Category</h3>
          {categoryChart.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryChart}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryChart.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-data">No projects yet</p>
          )}
        </div>

        <div className="chart-container full-width">
          <h3>Voting Distribution</h3>
          {votingTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={votingTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="upvotes" stroke="#4ECDC4" />
                <Line type="monotone" dataKey="downvotes" stroke="#FF6B6B" />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-data">No projects yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
