import React from "react";
import NoteNotes from "./NoteNotes";
import DeleteButton from "./DeleteButton";
import ArchivedButton from "./ArchivedButton";

function NoteItem ({ title, createdAt, body, id, onDelete, archived, onArchived }) {
    return (
        <div className="notes-item">
            <NoteNotes title={title} createdAt={createdAt} body={body} />
            <div className="note-item_action">
                <DeleteButton id={id} onDelete={onDelete} />
                <ArchivedButton id={id} onArchived={onArchived} archived={archived} />
            </div>
        </div>
    )
}

export default NoteItem