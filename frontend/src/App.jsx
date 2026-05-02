import React, { useEffect, useState } from 'react';
import axios from 'axios';

const App = () => {
  // 1. Initialize state with appropriate types (null or empty array)
  const [notes, setNotes] = useState([]);

  // 2. dataextract needs to accept 'res' in the .then() block
  function dataExtract() {
    axios.get("http://localhost:3000/notes")
      .then((res) => {
        console.log("Connected to axios");
        // Ensure you are accessing the correct path in your JSON response
        setNotes(res.data.notes || res.data); 
      })
      .catch(err => console.error("Fetch error:", err));
  }

  useEffect(() => {
    dataExtract();
  }, []);

  function submitHandler(e) {
    e.preventDefault();
    
    // 3. Accessing form elements correctly
    const title = e.target.title.value;
    const desc = e.target.desc.value;

    axios.post("http://localhost:3000/notes", {
      title: title,
      desc: desc
    })
    .then(() => {
      dataExtract(); // Refresh list after posting
      e.target.reset(); // Clear the form
    })
    .catch(err => console.error("Post error:", err));
  }
function handledelete(id){
axios.delete(`http://localhost:3000/notes/${id}`)
.then(()=>{
  dataExtract()
})

 } 
 function descchange(id , value){
const updatednotes = notes.map((n)=>
n._id === id ? {...n , desc :value} : n
)
setNotes(updatednotes)
axios.patch(`http://localhost:3000/notes/${id}`,{
  desc : value
})
.then(()=>{
  console.log("desc update")
})
 }
function titlechange(id, value) {
  // Pehle UI update karein (Local State)
  // Hum current notes array ko map karenge aur sirf us ID wale note ka title badlenge
  const updatedNotes = notes.map((n) => 
    n._id === id ? { ...n, title: value } : n
  );
  setNotes(updatedNotes);

  // Ab server par bhejein
  axios.patch(`http://localhost:3000/notes/${id}`, {
    title: value
  })
  .then(() => {
    console.log("Database update ho gaya!");
    // dataExtract(); // Isko abhi comment rakhein jab tak basics chal na jaye
  })
  .catch(err => console.error("Server error:", err));
}
 
 return (
    <div className='container'>
      {/* 4. Added the onSubmit handler to the form */}
      <form onSubmit={submitHandler}>
        <input type="text" name='title' placeholder='enter title' required />
        <input type="text" name='desc' placeholder='enter description' required />
        <button type="submit">create</button>
      </form>

      <div className="box">
        {/* 5. Added a check to ensure notes exists before mapping */}
        {notes && notes.map((note, index) => (
          <div className='box2' key={note.id || index}>
  <input 
  type='text' 
  value={note.title} 
  onChange={(e) => titlechange(note._id, e.target.value)} 
/>
<input type = "text" value = {note.desc} onChange={(e)=> descchange(note._id , e.target.value)}   />
         
          <button onClick={() => handledelete(note._id)}>delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;