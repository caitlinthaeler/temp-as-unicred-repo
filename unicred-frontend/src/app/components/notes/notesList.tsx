import NotesCard from "./notesCard"

export default function NotesList() {
    return (
        /* card grid for groups */
        <div className="grid flex grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
            <NotesCard title="Notes 1"/>
            <NotesCard title="Notes 2"/>
            <NotesCard title="Notes 3"/>
            <NotesCard title="Notes 4"/>
            <NotesCard title="Notes 5"/>
        </div>
    );
}