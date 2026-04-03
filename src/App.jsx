import React, { useState } from "react";

import Header from './Header'
import Footer from './Footer.jsx'
import Note from './Note.jsx'
import notes from './notes.js'
import CreateArea from "./CreateArea.jsx";
// function makenotes(text){
//   return(
//     <Note key={text.id} title={text.title} content={text.Description}/>
//   )
// }
function App(){

  const [notes,setNote]=useState([]);

  function addNote(newNote){
    setNote(prevNote=>{
      return [...prevNote,newNote];
    })
  }

  function deleteNote(id){
    setNote(prevNote =>{
      return prevNote.filter((noteItem,index) =>{
        return index!==id;
      })
    })
  }
  return (
    <div>
      <Header/>
      <CreateArea onAdd={addNote}/>
      {/* {notes.map(makenotes)}; */}
      {notes.map((noteItem,index) => {
        return (
        <Note 
        key={index}
        id={index}
        title={noteItem.title} 
        content={noteItem.content} 
        onDelete={deleteNote}/>
        )
      })}
      <Footer/>
    </div>
  )
}
export default App