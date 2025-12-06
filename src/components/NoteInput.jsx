import React from "react";

class NoteInput extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            title: '',
            body: '',
            maxTitleLength: 50,
        }

        this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
        this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
        this.onSubmitChangeEventHandler = this.onSubmitChangeEventHandler.bind(this);
    }

    onTitleChangeEventHandler(event) {
        const { maxTitleLength } = this.state;
        if(event.target.value.length <= maxTitleLength) {
            this.setState({ title: event.target.value });
        }
    }

    onBodyChangeEventHandler(event) {
        this.setState(() => {
            return {
                body: event.target.value,
            }
        })
    }

    onSubmitChangeEventHandler(event) {
        event.preventDefault();
        this.props.addNote(this.state);
    }

    render () {
        const { title, body, maxTitleLength } = this.state;
        return (
                <form className="note-input" onSubmit={this.onSubmitChangeEventHandler}>
                    <p className="note-input_title_char-limit">Sisa karakter: {maxTitleLength - title.length}</p>
                    <input type="text" placeholder="Judul" value={this.state.title} onChange={this.onTitleChangeEventHandler} />
                    <textarea placeholder="Tuliskan Catatanmu di Sini" value={this.state.body} onChange={this.onBodyChangeEventHandler}></textarea>
                    <button type="submit">Buat</button>
                </form>
        )
    }
}

export default NoteInput;