import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://127.0.0.1:8500/api/notes", {
        title,
        content,
      });

      navigate("/"); // go back to home after creating note
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex justify-center items-center ">
      <div className="p-10 rounded-lg shadow-xl w-[550px]">
        <h2 className="text-3xl font-semibold text-center text-primary mb-6">Create Note</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full p-4  rounded-md focus:outline focus:outline-green-300"
            />
          </div>

          <div className="mb-4">
            <textarea
              placeholder="Content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="5"
              required
              className="w-full p-4 border border-base-300 rounded-md focus:outline focus:outline-green-300"
            />
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              className="btn btn-primary w-full"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePage;
