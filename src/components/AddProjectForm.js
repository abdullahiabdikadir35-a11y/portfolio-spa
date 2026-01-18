import React, { useState } from "react";
import "./AddProjectForm.css";

function AddProjectForm({ addProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description) return;
    addProject({ title, description });
    setTitle("");
    setDescription("");
  };

  return (
    <form className="add-project-form" onSubmit={handleSubmit}>
      <h2>Add Project</h2>
      <label htmlFor="title">Title</label>
      <input
        id="title"
        type="text"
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
  );
}

export default AddProjectForm;
