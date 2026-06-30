function NotesInput({notes, setNotes}){
    return (
        <textarea
        rows="10"
        cols="50"
        placeholder="Paste your notes here..."
        value={notes}
        onChange={(e)=>setNotes(e.target.value)}
         
         />
 );
}
export default NotesInput;