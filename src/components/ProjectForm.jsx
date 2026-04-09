import React, { useState } from 'react';
import { useVoting } from '../context/VotingContext';
import '../styles/components.css';

const ProjectForm = ({ onClose, projectToEdit }) => {
  const { addProject, updateProject, currentUser } = useVoting();
  const [formData, setFormData] = useState(
    projectToEdit || {
      title: '',
      description: '',
      category: 'Features',
      tags: '',
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.description.trim()) {
      alert('Title and description are required!');
      return;
    }

    const newProject = {
      ...formData,
      createdBy: currentUser.id,
      createdDate: new Date(),
      tags: formData.tags
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t),
      votes: {
        upvotes: 0,
        downvotes: 0,
        userVotes: {},
      },
      status: 'active',
    };

    if (projectToEdit) {
      updateProject(projectToEdit.id, newProject);
    } else {
      addProject(newProject);
    }

    onClose();
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h2>{projectToEdit ? 'Edit Project' : 'Create New Project'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Project Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter project title"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your project"
              rows="4"
              required
            ></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option>Features</option>
                <option>AI/ML</option>
                <option>Design</option>
                <option>Infrastructure</option>
                <option>Backend</option>
                <option>Security</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="tags">Tags (comma-separated)</label>
              <input
                type="text"
                id="tags"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="e.g., urgent, high-priority"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {projectToEdit ? 'Update Project' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectForm;
