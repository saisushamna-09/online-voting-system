import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import { useVoting } from '../context/VotingContext';
import ProjectCard from '../components/ProjectCard';
import ProjectForm from '../components/ProjectForm';
import { sortProjectsByVotes } from '../utils/helpers';
import '../styles/pages.css';

const Dashboard = ({ onSelectProject }) => {
  const { projects, deleteProject } = useVoting();
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');

  const categories = ['All', ...new Set(projects.map((p) => p.category))];
  const filteredProjects = filterCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === filterCategory);
  const sortedProjects = sortProjectsByVotes(filteredProjects);

  const handleEdit = (project) => {
    setEditingProject(project);
    setShowForm(true);
  };

  const handleDelete = (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      deleteProject(projectId);
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingProject(null);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Project Voting System</h1>
          <p>Vote on your favorite projects and ideas</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          <FiPlus /> New Project
        </button>
      </div>

      <div className="filters">
        <span className="filter-label">Filter by Category:</span>
        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${filterCategory === category ? 'active' : ''}`}
              onClick={() => setFilterCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {sortedProjects.length > 0 ? (
          sortedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={() => handleEdit(project)}
              onDelete={() => handleDelete(project.id)}
              onSelect={() => onSelectProject(project)}
            />
          ))
        ) : (
          <div className="no-projects">
            <p>No projects yet. Create one to get started!</p>
          </div>
        )}
      </div>

      {showForm && <ProjectForm onClose={handleFormClose} projectToEdit={editingProject} />}
    </div>
  );
};

export default Dashboard;
