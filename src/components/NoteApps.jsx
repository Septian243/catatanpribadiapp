import React from "react";
import NoteList from "./NoteList";
import { getInitialData, showFormattedDate } from "../utils";
import NoteInput from "./NoteInput";

class NoteApps extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            notes: getInitialData(),
            search:"",
        }

        this.OnDeleteHandler = this.OnDeleteHandler.bind(this);
        this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
        this.onSearchNoteHandler = this.onSearchNoteHandler.bind(this);
        this.onArchiveHandler = this.onArchiveHandler.bind(this);
    }

    OnDeleteHandler(id) {
        const notes = this.state.notes.filter(note => note.id !== id);
        this.setState({ notes });
    }

    onAddNoteHandler({ title, body }) {
        this.setState((prevState) => {
            return {
                notes: [
                    ...prevState.notes,
                    {
                        id: +new Date(),
                        title,
                        createdAt: showFormattedDate(new Date()),
                        body,
                        archived: false,
                    }
                ]
            }
        })
    }

    onSearchNoteHandler(event) {
        this.setState({ search: event.target.value });
    }

    onArchiveHandler(id) {
        const notes = this.state.notes.map((note) =>
            note.id === id ? { ...note, archived: !note.archived } : note
        );
        this.setState({ notes });
    }

    render() {
        const { notes, search } = this.state;
        const filteredNotes = this.state.notes.filter(note => note.title.toLowerCase().includes(this.state.search.toLowerCase()));
        const activeNotes = filteredNotes.filter((note) => !note.archived);
        const archivedNotes = filteredNotes.filter((note) => note.archived);
        return (
            <div className="note-apps">
                <div className="note-app_header">
                    <h1>Notes</h1>
                    <input type="text" placeholder="Cari Catatan..." value={this.state.search} onChange={this.onSearchNoteHandler} />
                </div>
                <div className="note-app_body">
                    <h2>Buat Catatan</h2>
                    <NoteInput addNote = {this.onAddNoteHandler} />
                    <h2>Catatan Aktif</h2>
                    <NoteList notes={activeNotes} onDelete={this.OnDeleteHandler} onArchived={this.onArchiveHandler} />
                    <h2>Catatan Diarsipkan</h2>
                    <NoteList notes={archivedNotes} onDelete={this.OnDeleteHandler} onArchived={this.onArchiveHandler} />
                </div>
            </div>
        )
    }
}

export default NoteApps;