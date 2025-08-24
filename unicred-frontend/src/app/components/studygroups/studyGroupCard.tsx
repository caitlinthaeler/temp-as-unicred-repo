import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"

export default function StudyGroupCard(props: { title?: string }) {
    return (
        <div>
            <Card className="w-auto h-full">
                <CardHeader className={undefined}>
                    <CardTitle className={undefined}>{props.title}</CardTitle>
                </CardHeader>
                <CardContent className={undefined}>
                    <p>This is where the card content goes</p>
                </CardContent>
            </Card>
        </div>
       
    );
}