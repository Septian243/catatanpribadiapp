import React from "react";

function NoteTitle ({ title }) {
    return (
        <div className="note-item">
            <h2 className="note-item_title">{title}</h2>
        </div>
    );
}

export default NoteTitle;