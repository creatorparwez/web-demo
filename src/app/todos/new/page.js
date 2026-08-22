"use client";
import { useState } from "react";

export default function AddNewNote() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  function addNote() {
    setNotes([...notes, note]);
    setNote("");
  }
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold">My Notes</h1>
        <p className="text-gray-500 mt-1">Keep track of your ideas</p>
      </div>
      <div className="flex justify-center">
        <input
          placeholder="Write something..."
          value={note}
          onChange={(event) => setNote(event.target.value)}
        ></input>
        <button className="bg-amber-400 p-2 rounded-[7] text-white" onClick={addNote}>Add</button>
      </div>

      {notes.map((item, index) => 
        <div className="bg-amber-100 border-2 border-black flex-col gap-2">
            <p className="text-black p-4" key={index}>{item}</p>;
        </div>
      )}
    </div>
  );
}
