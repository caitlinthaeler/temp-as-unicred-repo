import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"


export default function Dashboard() {
  return (
    <div className="flex flex-col w-auto h-full m-5 gap-1">
        {/* welcome/action buttons */}
        <div className="bg-gray-300 h-full">
            <Card className="w-full h-full">
                <CardHeader>
                    <CardTitle>Welcome back, Caitlin!</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>This is where the card content goes</p>
                </CardContent>
            </Card>
        </div>

        {/* activity */}
        <div className="flex flex-row gap-1">
            <div className="bg-gray-300 h-full w-full items-center">
                <Card />
            </div>
            <div className="bg-gray-300 h-full w-full">
                <Card />
            </div>
        </div>

        {/* rewards */}
        <div className="bg-gray-300">
            <Card />
        </div>
    </div>
  );
}