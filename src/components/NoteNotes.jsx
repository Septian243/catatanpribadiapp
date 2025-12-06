import React from "react";

function NoteNotes ({ title, createdAt, body }) {
    return (
        <div className="note-item_content">
            <h2 className="note-item_title">{title}</h2>
            <p className="note-item_date">{createdAt}</p>
            <p className="note-item_body">{body}</p>
        </div>
    )
}

export default NoteNotes;