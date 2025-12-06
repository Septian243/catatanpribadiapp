import React from "react";

function ArchivedButton ({ id, onArchived, archived }) {
    return <button className="note-item_archive-button" onClick={() => onArchived(id)}>{archived ? "Aktifkan" : "Arsipkan"}</button>
}

export default ArchivedButton;