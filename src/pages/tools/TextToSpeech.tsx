import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Play, Pause, StopCircle, Volume2 } from "lucide-react";

const TextToSpeech = () => {
  const [text, setText] = useState("Hello! Welcome to Toolnix, your all-in-one toolkit for productivity.");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string>("");
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [volume, setVolume] = useState(1);
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      if (availableVoices.length > 0 && !selectedVoice) {
        const englishVoice = availableVoices.find((v) => v.lang.startsWith("en")) || availableVoices[0];
        setSelectedVoice(englishVoice.name);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const speak = () => {
    if (!text.trim()) {
      toast.error("Please enter some text");
      return;
    }

    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = voices.find((v) => v.name === selectedVoice);
    if (voice) utterance.voice = voice;

    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => {
      setSpeaking(false);
      setPaused(false);
    };
    utterance.onerror = () => {
      setSpeaking(false);
      setPaused(false);
      toast.error("Speech synthesis failed");
    };

    window.speechSynthesis.speak(utterance);
  };

  const pause = () => {
    window.speechSynthesis.pause();
    setPaused(true);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
  };

  return (
    <>
      <Helmet>
        <title>Text to Speech - Convert Text to Audio | Toolnix</title>
        <meta name="description" content="Convert text to speech online for free. Adjust voice, speed, and pitch. Works in your browser with no downloads required." />
        <meta name="keywords" content="text to speech, tts, speech synthesis, voice generator, read aloud" />
      </Helmet>
      <ToolLayout
        title="Text to Speech"
        description="Convert text to spoken audio in your browser"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["text to speech", "tts", "voice", "audio", "speech"]}
      >
        <div className="space-y-6">
          {/* Text Input */}
          <div>
            <Label htmlFor="text" className="mb-2 block">Enter Text</Label>
            <Textarea
              id="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste text to convert to speech..."
              rows={6}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">{text.length} characters</p>
          </div>

          {/* Voice Selection */}
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-6 space-y-6">
              <div>
                <Label className="mb-2 block">Voice</Label>
                <Select value={selectedVoice} onValueChange={setSelectedVoice}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a voice" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {voices.map((voice) => (
                      <SelectItem key={voice.name} value={voice.name}>
                        {voice.name} ({voice.lang})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid sm:grid-cols-3 gap-6">
                <div>
                  <Label className="mb-2 block">Speed: {rate.toFixed(1)}x</Label>
                  <Slider value={[rate]} onValueChange={(v) => setRate(v[0])} min={0.5} max={2} step={0.1} />
                </div>
                <div>
                  <Label className="mb-2 block">Pitch: {pitch.toFixed(1)}</Label>
                  <Slider value={[pitch]} onValueChange={(v) => setPitch(v[0])} min={0.5} max={2} step={0.1} />
                </div>
                <div>
                  <Label className="mb-2 block flex items-center gap-2">
                    <Volume2 className="h-4 w-4" />
                    Volume: {Math.round(volume * 100)}%
                  </Label>
                  <Slider value={[volume]} onValueChange={(v) => setVolume(v[0])} min={0} max={1} step={0.1} />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Controls */}
          <div className="flex gap-3">
            <Button
              onClick={speaking && !paused ? pause : speak}
              className="flex-1"
              variant={speaking && !paused ? "secondary" : "default"}
            >
              {speaking && !paused ? (
                <>
                  <Pause className="h-4 w-4 mr-2" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  {paused ? "Resume" : "Speak"}
                </>
              )}
            </Button>
            <Button onClick={stop} variant="outline" disabled={!speaking && !paused}>
              <StopCircle className="h-4 w-4 mr-2" />
              Stop
            </Button>
          </div>

          {/* Status */}
          {speaking && (
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-1 bg-primary rounded-full animate-pulse"
                      style={{
                        height: `${Math.random() * 16 + 8}px`,
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>
                <span className="text-sm text-primary">
                  {paused ? "Paused" : "Speaking..."}
                </span>
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default TextToSpeech;
