import React from "react";
import NoteItem from "./NoteItem";

function NoteList ({ notes, onDelete, onArchived }) {
    return (
        <div className="note-list">
            {
                notes.length > 0 ? (
                    notes.map((note) => (
                        <NoteItem key={note.id} id={note.id} onDelete={onDelete} onArchived={onArchived} {...note} />
                    ))
                ) : (
                    <p className="note-list_empty-message">Tidak ada catatan</p>
                )}
        </div>
    )
}

export default NoteList;