import Image from "next/image";

import StudyGroupsList from "../components/studygroups/studyGroupsList";
import { Divide } from "lucide-react";

export default function StudyGroupsPage() {
  return (
    <div className="m-5">
        {/* subheader */}
        <div></div>

        {/* card grid for groups */}
        <StudyGroupsList />
    </div>
    
  );
}
