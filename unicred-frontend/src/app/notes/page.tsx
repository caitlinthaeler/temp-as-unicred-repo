import Image from "next/image";

import NotesList from "../components/notes/notesList";
import { Divide } from "lucide-react";

export default function NotesPage() {
  return (
    <div className="m-5">
      {/* subheader */}
      <div></div>

      {/* section 1 */}
      <NotesList />
      
      {/* section 2 */}
      <div></div>
    </div>
    
  );
}
