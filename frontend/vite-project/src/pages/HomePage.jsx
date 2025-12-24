import React from "react";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import axios from "axios";
const HomePage = () => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8500/api/notes");
        console.log(res.data);
        setNotes(res.data);
      } catch (error) {
        console.log("Error fetching notes");
        console.log(error.response);
      }
    };

    fetchNotes();
  }, []);

  return (
    <div>
      <Navbar />

      <div className="p-6 grid gap-4">
        {notes.length === 0 ? <p>No Notes Found</p> : (notes.map((item)=> (
          <div key={notes._id} className="p-6 border rounded shadow">
            <h1 className="text-xl font-semibold">{item.title}</h1>
            <p className="text-lg font-medium">{item.content}</p>
          </div>
        )))}
      </div>
    </div>
  );
};

export default HomePage;
