import { useState, useEffect, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Keyboard, RotateCcw, Timer, Award } from "lucide-react";

const sampleTexts = [
  "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet and is perfect for typing practice.",
  "Programming is the art of telling a computer what to do. Good code is its own best documentation. Write code that humans can read.",
  "Success is not final, failure is not fatal. It is the courage to continue that counts. Keep pushing forward every single day.",
  "Technology is best when it brings people together. Innovation distinguishes between a leader and a follower. Think different.",
  "The only way to do great work is to love what you do. If you have not found it yet, keep looking. Do not settle for less.",
];

const TypingSpeedTest = () => {
  const [text, setText] = useState("");
  const [input, setInput] = useState("");
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [errors, setErrors] = useState(0);

  const newTest = useCallback(() => {
    setText(sampleTexts[Math.floor(Math.random() * sampleTexts.length)]);
    setInput("");
    setStarted(false);
    setFinished(false);
    setStartTime(null);
    setEndTime(null);
    setErrors(0);
  }, []);

  useEffect(() => {
    newTest();
  }, [newTest]);

  const handleInput = (value: string) => {
    if (finished) return;

    if (!started && value.length > 0) {
      setStarted(true);
      setStartTime(Date.now());
    }

    // Count errors
    let errorCount = 0;
    for (let i = 0; i < value.length; i++) {
      if (value[i] !== text[i]) errorCount++;
    }
    setErrors(errorCount);

    setInput(value);

    if (value === text) {
      setFinished(true);
      setEndTime(Date.now());
    }
  };

  const calculateWPM = () => {
    if (!startTime || !endTime) return 0;
    const minutes = (endTime - startTime) / 60000;
    const words = text.split(" ").length;
    return Math.round(words / minutes);
  };

  const calculateAccuracy = () => {
    if (input.length === 0) return 100;
    const correct = input.split("").filter((char, i) => char === text[i]).length;
    return Math.round((correct / input.length) * 100);
  };

  const getElapsedTime = () => {
    if (!startTime) return 0;
    const end = endTime || Date.now();
    return Math.round((end - startTime) / 1000);
  };

  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (started && !finished) {
      const interval = setInterval(() => setElapsed(getElapsedTime()), 100);
      return () => clearInterval(interval);
    }
  }, [started, finished]);

  return (
    <>
      <Helmet>
        <title>Typing Speed Test - Test Your WPM | Toolnix</title>
        <meta name="description" content="Test your typing speed with our free online typing test. Measure your WPM (words per minute) and accuracy. Improve your typing skills today." />
        <meta name="keywords" content="typing test, wpm test, typing speed, words per minute, typing practice" />
      </Helmet>
      <ToolLayout
        title="Typing Speed Test"
        description="Test your typing speed and accuracy"
        category="Utilities"
        categoryPath="/category/generators"
        keywords={["typing", "speed", "wpm", "test", "practice"]}
      >
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-4 text-center">
                <Timer className="h-5 w-5 mx-auto mb-1 text-primary" />
                <p className="text-2xl font-bold">{started ? elapsed : 0}s</p>
                <p className="text-xs text-muted-foreground">Time</p>
              </CardContent>
            </Card>
            <Card className="border-green-500/20 bg-green-500/5">
              <CardContent className="p-4 text-center">
                <Keyboard className="h-5 w-5 mx-auto mb-1 text-green-500" />
                <p className="text-2xl font-bold">{finished ? calculateWPM() : "--"}</p>
                <p className="text-xs text-muted-foreground">WPM</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/20 bg-blue-500/5">
              <CardContent className="p-4 text-center">
                <Award className="h-5 w-5 mx-auto mb-1 text-blue-500" />
                <p className="text-2xl font-bold">{calculateAccuracy()}%</p>
                <p className="text-xs text-muted-foreground">Accuracy</p>
              </CardContent>
            </Card>
            <Card className="border-red-500/20 bg-red-500/5">
              <CardContent className="p-4 text-center">
                <span className="text-red-500 text-lg">✗</span>
                <p className="text-2xl font-bold">{errors}</p>
                <p className="text-xs text-muted-foreground">Errors</p>
              </CardContent>
            </Card>
          </div>

          {/* Text Display */}
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-6">
              <Label className="mb-3 block">Type this text:</Label>
              <p className="text-lg font-mono leading-relaxed p-4 bg-secondary/30 rounded-lg">
                {text.split("").map((char, i) => {
                  let className = "text-muted-foreground";
                  if (i < input.length) {
                    className = input[i] === char ? "text-green-500" : "text-red-500 bg-red-500/20";
                  } else if (i === input.length) {
                    className = "bg-primary/30 text-foreground";
                  }
                  return (
                    <span key={i} className={className}>
                      {char}
                    </span>
                  );
                })}
              </p>
            </CardContent>
          </Card>

          {/* Input */}
          <div>
            <Label className="mb-2 block">Start typing here:</Label>
            <textarea
              value={input}
              onChange={(e) => handleInput(e.target.value)}
              className="w-full h-32 p-4 rounded-lg border border-border bg-secondary/30 font-mono text-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder={finished ? "Test complete!" : "Click here and start typing..."}
              disabled={finished}
              autoFocus
            />
          </div>

          {/* Results & Reset */}
          {finished && (
            <Card className="border-green-500/30 bg-green-500/10">
              <CardContent className="p-6 text-center">
                <Award className="h-12 w-12 mx-auto mb-3 text-green-500" />
                <h3 className="text-2xl font-bold mb-2">Test Complete!</h3>
                <p className="text-lg">
                  You typed <span className="font-bold text-primary">{calculateWPM()} WPM</span> with{" "}
                  <span className="font-bold text-blue-500">{calculateAccuracy()}% accuracy</span>
                </p>
              </CardContent>
            </Card>
          )}

          <Button onClick={newTest} className="w-full" variant={finished ? "default" : "outline"}>
            <RotateCcw className="h-4 w-4 mr-2" />
            {finished ? "Try Again" : "New Text"}
          </Button>
        </div>
      </ToolLayout>
    </>
  );
};

export default TypingSpeedTest;
