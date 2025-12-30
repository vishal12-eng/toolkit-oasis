import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const TwitterCounter = () => {
  const [text, setText] = useState("");
  const maxLength = 280;
  const remaining = maxLength - text.length;
  const progress = (text.length / maxLength) * 100;

  return (
    <>
      <Helmet>
        <title>Twitter Character Counter - Count Tweet Characters</title>
        <meta name="description" content="Count characters for Twitter/X posts. Stay within the 280 character limit with real-time counting." />
      </Helmet>
      <ToolLayout
        title="Twitter Character Counter"
        description="Count characters for your tweets and stay within the limit"
        category="Social Media Tools"
        categoryPath="/category/social"
      >
        <div className="space-y-6">
          <Textarea
            placeholder="Type your tweet here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-[150px] text-lg"
          />
          
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Characters used:</span>
                  <span className={`text-2xl font-bold ${remaining < 0 ? 'text-destructive' : remaining < 20 ? 'text-yellow-500' : 'text-primary'}`}>
                    {text.length} / {maxLength}
                  </span>
                </div>
                <Progress value={Math.min(progress, 100)} className={remaining < 0 ? '[&>div]:bg-destructive' : ''} />
                <div className="flex justify-between text-sm">
                  <span className={remaining < 0 ? 'text-destructive font-bold' : 'text-muted-foreground'}>
                    {remaining < 0 ? `${Math.abs(remaining)} characters over limit!` : `${remaining} characters remaining`}
                  </span>
                  <span className="text-muted-foreground">
                    ~{Math.ceil(text.length / 280)} tweet(s)
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default TwitterCounter;
