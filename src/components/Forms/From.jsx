import React from "react";

/**
 * Reusable Form Component
 * @param {Array} fields - Array of field configs: { name, label, type, required }
 * @param {Function} onSubmit - Callback with form data
 */
export default function Form({ fields, onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {};
    fields.forEach((f) => {
      data[f.name] = e.target[f.name].value;
    });
    onSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow rounded-lg p-6 space-y-4"
    >
      {fields.map((f) => (
        <div key={f.name}>
          <label className="block text-gray-700 mb-1">{f.label}</label>
          <input
            type={f.type}
            name={f.name}
            className="w-full border rounded p-2 focus:ring focus:ring-blue-300"
            required={f.required}
          />
        </div>
      ))}
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Submit
      </button>
    </form>
  );
}
