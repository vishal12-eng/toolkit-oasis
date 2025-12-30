import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const EngagementRate = () => {
  const [followers, setFollowers] = useState("");
  const [likes, setLikes] = useState("");
  const [comments, setComments] = useState("");
  const [shares, setShares] = useState("");
  const [saves, setSaves] = useState("");

  const totalEngagements = (parseInt(likes) || 0) + (parseInt(comments) || 0) + (parseInt(shares) || 0) + (parseInt(saves) || 0);
  const followerCount = parseInt(followers) || 0;
  const engagementRate = followerCount > 0 ? ((totalEngagements / followerCount) * 100).toFixed(2) : "0.00";

  const getRating = (rate: number) => {
    if (rate >= 6) return { text: "Excellent", color: "text-green-500" };
    if (rate >= 3) return { text: "Good", color: "text-blue-500" };
    if (rate >= 1) return { text: "Average", color: "text-yellow-500" };
    return { text: "Low", color: "text-red-500" };
  };

  const rating = getRating(parseFloat(engagementRate));

  return (
    <>
      <Helmet>
        <title>Engagement Rate Calculator - Social Media Analytics</title>
        <meta name="description" content="Calculate your social media engagement rate. Measure likes, comments, shares, and saves against your follower count." />
      </Helmet>
      <ToolLayout
        title="Engagement Rate Calculator"
        description="Calculate your social media engagement rate"
        category="Social Media Tools"
        categoryPath="/category/social"
      >
        <div className="space-y-6">
          <div className="grid gap-4">
            <div>
              <Label htmlFor="followers">Total Followers</Label>
              <Input
                id="followers"
                type="number"
                placeholder="10000"
                value={followers}
                onChange={(e) => setFollowers(e.target.value)}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="likes">Likes</Label>
                <Input
                  id="likes"
                  type="number"
                  placeholder="500"
                  value={likes}
                  onChange={(e) => setLikes(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="comments">Comments</Label>
                <Input
                  id="comments"
                  type="number"
                  placeholder="50"
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="shares">Shares</Label>
                <Input
                  id="shares"
                  type="number"
                  placeholder="25"
                  value={shares}
                  onChange={(e) => setShares(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="saves">Saves</Label>
                <Input
                  id="saves"
                  type="number"
                  placeholder="100"
                  value={saves}
                  onChange={(e) => setSaves(e.target.value)}
                />
              </div>
            </div>
          </div>

          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground mb-2">Your Engagement Rate</p>
              <p className="text-5xl font-bold text-primary">{engagementRate}%</p>
              <p className={`text-lg font-medium mt-2 ${rating.color}`}>{rating.text}</p>
              <p className="text-sm text-muted-foreground mt-4">
                {totalEngagements.toLocaleString()} total engagements from {followerCount.toLocaleString()} followers
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <Label className="mb-2 block">Engagement Rate Benchmarks</Label>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>• <span className="text-red-500">Below 1%</span> - Low engagement</p>
                <p>• <span className="text-yellow-500">1% - 3%</span> - Average engagement</p>
                <p>• <span className="text-blue-500">3% - 6%</span> - Good engagement</p>
                <p>• <span className="text-green-500">Above 6%</span> - Excellent engagement</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default EngagementRate;
