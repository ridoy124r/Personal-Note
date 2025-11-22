import { useState, useEffect } from "react";

const NoteForm = () => {
 
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  
  const [task, setTask] = useState(() => {
    return JSON.parse(localStorage.getItem("notes")) || [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(task));
  }, [task]);

 
  const submitHandler = (e) => {
    e.preventDefault();

    if (!title.trim() || !details.trim()) return;

    setTask([...task, { title, details }]);
    setTitle("");
    setDetails("");
  };

  const deleteNote = (index) => {
    const updatedNotes = task.filter((_, idx) => idx !== index);
    setTask(updatedNotes);
  };

  return (
    <div className="lg:flex min-h-screen bg-gray-100 p-6">
     
      <form
        onSubmit={submitHandler}
        className="w-full max-w-2xl bg-white/80 border border-white/20 p-8 md:p-12 mb-10 lg:mb-0"
      >
      
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Add Notes
          </h1>
          <p className="text-gray-500 text-sm">Create and organize your thoughts</p>
        </div>

        {/* Title Input */}
        <div className="group mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Note Title
          </label>
          <input
            type="text"
            placeholder="Enter note heading"
            className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white transition-all duration-300 text-gray-800 placeholder-gray-400"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Details Textarea */}
        <div className="group mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Details
          </label>
          <textarea
            className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl resize-none h-48 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all duration-300 text-gray-800 placeholder-gray-400"
            placeholder="Enter your details..."
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          ></textarea>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full md:w-auto px-8 py-4 bg-linear-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/50 hover:shadow-xl hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-indigo-300"
        >
          Add Note
        </button>
      </form>

      {/* NOTES SECTION */}
      <div className=" border-l-2 border-amber-200 p-10 bg-amber-950 h-full overflow-auto">
        <h1 className="text-4xl text-cyan-100 mb-6">Your Notes</h1>

        <div className="flex flex-wrap gap-5">
          {task.map((elem, idx) => (
            <div
              key={idx}
              className="relative h-60 w-60 rounded-xl bg-cover bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] py-9 px-5 text-black shadow-lg"
            >
             
              <button
                onClick={() => deleteNote(idx)}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full px-2 py-1 text-xs hover:bg-red-600"
              >
                X
              </button>

              <h3 className="leading-tight text-xl mt-1 font-bold">{elem.title}</h3>
              <p className="mt-3 leading-tight font-medium text-gray-600">{elem.details}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NoteForm;
