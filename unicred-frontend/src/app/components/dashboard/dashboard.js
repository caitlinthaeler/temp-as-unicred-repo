import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"


export default function Dashboard() {
  return (
    <div className="flex flex-col w-auto h-auto m-5 gap-5">
        {/* welcome/action buttons */}
        <div className="">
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
        <div className="flex flex-row flex-wrap gap-5">
            <div className="flex-1 h-full w-auto items-center">
                <Card className="min-w-100 w-full h-full">
                <CardHeader>
                    <CardTitle>Notifications</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>This is where the card content goes</p>
                </CardContent>
            </Card>
            </div>
            <div className="flex-1 h-full w-auto">
                <Card className="min-w-100 w-full h-full">
                <CardHeader>
                    <CardTitle>Leaderboards</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>This is where the card content goes</p>
                </CardContent>
            </Card>
            </div>
        </div>

        {/* rewards */}
        <div className="">
            <Card className="min-w-100 w-full h-full">
                <CardHeader>
                    <CardTitle>Featured</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>This is where the card content goes</p>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}