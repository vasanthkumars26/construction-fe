import React from "react";

const ProjectCard = ({ project, isAdmin, onEdit, onDelete }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden">
      <img
        src={project.image || "https://via.placeholder.com/400x250"}
        alt={project.title}
        className="h-48 w-full object-cover"
      />
      <div className="p-4">
        <h4 className="text-lg font-semibold">{project.title}</h4>
        <p className="text-gray-500">{project.location}</p>
        {project.budget && <p className="text-gray-700">Budget: ${project.budget}</p>}
        {project.description && (
          <p className="text-gray-600 mt-2">{project.description}</p>
        )}
      </div>

      {isAdmin && (
        <div className="flex justify-between p-4 border-t">
          <button
            onClick={() => onEdit(project)}
            className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(project._id)}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
