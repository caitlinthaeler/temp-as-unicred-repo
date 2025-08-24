import Image from "next/image";
import Dashboard from "./components/dashboard/dashboard";
import StudyGroups from "./components/studygroups/studyGroupsList";
import { Divide } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* display component based on url */}

      <Dashboard />
    </div>
    
  );
}
