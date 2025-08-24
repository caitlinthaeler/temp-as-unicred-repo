import StudyGroupCard from "./studyGroupCard"

export default function StudyGroupsList() {
    return (
        /* card grid for groups */
        <div className="grid flex grid-cols-1 md:grid-cols-2 gap-5">
            <StudyGroupCard title="Study Group 1"/>
            <StudyGroupCard title="Study Group 2"/>
            <StudyGroupCard title="Study Group 3"/>
            <StudyGroupCard title="Study Group 4"/>
            <StudyGroupCard title="Study Group 5"/>
        </div>
    );
}