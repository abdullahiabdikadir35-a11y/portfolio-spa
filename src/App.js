import React, { useState } from "react";
import "./App.css";

function App() {
  // State for the form inputs
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // State for all projects
  const [projects, setProjects] = useState([
    { title: "Project 1", description: "Description of Project 1" },
    { title: "Project 2", description: "Description of Project 2" },
    { title: "Project 3", description: "Description of Project 3" },
  ]);

  // State for search
  const [searchTerm, setSearchTerm] = useState("");

  // Add new project
  const handleAddProject = (e) => {
    e.preventDefault();
    if (!title) return; // don't add empty
    setProjects([...projects, { title, description }]);
    setTitle("");
    setDescription("");
  };

  // Filtered projects
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="app">
      <h1>Personal Project Showcase App</h1>

      {/* Form */}
      <form className="add-project-form" onSubmit={handleAddProject}>
        <h2>Add Project</h2>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          placeholder="Project title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          placeholder="Project description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {/* Search */}
      <input
        className="search-bar"
        placeholder="Search Projects"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Project list */}
      <div className="project-list">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project, index) => (
            <div key={index} className="project-card">
              <strong>{project.title}</strong>
              <p>{project.description}</p>
            </div>
          ))
        ) : (
          <p>No projects found.</p>
        )}
      </div>
    </div>
  );
}

export default App;
