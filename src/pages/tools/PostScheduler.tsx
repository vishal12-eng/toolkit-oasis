import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const PostScheduler = () => {
  const times = {
    instagram: { best: ["11:00 AM", "2:00 PM", "7:00 PM"], days: ["Tuesday", "Wednesday", "Friday"] },
    twitter: { best: ["8:00 AM", "12:00 PM", "5:00 PM"], days: ["Wednesday", "Friday"] },
    linkedin: { best: ["7:00 AM", "12:00 PM", "5:00 PM"], days: ["Tuesday", "Wednesday", "Thursday"] },
    facebook: { best: ["1:00 PM", "3:00 PM", "9:00 PM"], days: ["Thursday", "Friday", "Saturday"] },
    tiktok: { best: ["7:00 AM", "12:00 PM", "3:00 PM"], days: ["Tuesday", "Thursday", "Friday"] },
  };

  return (
    <>
      <Helmet><title>Best Post Time Calculator</title></Helmet>
      <ToolLayout title="Best Post Time Calculator" description="Find the best times to post on social media" category="Social Media Tools" categoryPath="/category/social">
        <div className="space-y-4">
          <p className="text-muted-foreground">General best posting times based on engagement data. Actual best times may vary for your audience.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {Object.entries(times).map(([platform, data]) => (
              <Card key={platform}>
                <CardHeader><CardTitle className="capitalize">{platform}</CardTitle></CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div><p className="text-sm text-muted-foreground">Best Times</p><p className="font-medium">{data.best.join(", ")}</p></div>
                    <div><p className="text-sm text-muted-foreground">Best Days</p><p className="font-medium">{data.days.join(", ")}</p></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};
export default PostScheduler;
