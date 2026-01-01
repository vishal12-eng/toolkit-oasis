import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Download, Trash2, Copy } from "lucide-react";

const NotepadOnline = () => {
  const [text, setText] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("notepad_content");
    if (saved) setText(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("notepad_content", text);
  }, [text]);

  const download = () => {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "notes.txt";
    a.click();
    toast.success("Downloaded!");
  };

  return (
    <>
      <Helmet><title>Online Notepad | Free Online Tools</title></Helmet>
      <ToolLayout title="Online Notepad" description="Simple notepad with auto-save" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-4">
          <Textarea value={text} onChange={e => setText(e.target.value)} placeholder="Start typing..." className="min-h-[400px] font-mono" />
          <div className="flex gap-2">
            <Button onClick={() => { navigator.clipboard.writeText(text); toast.success("Copied!"); }}><Copy className="h-4 w-4 mr-2" />Copy</Button>
            <Button variant="outline" onClick={download}><Download className="h-4 w-4 mr-2" />Download</Button>
            <Button variant="destructive" onClick={() => { setText(""); toast.success("Cleared!"); }}><Trash2 className="h-4 w-4 mr-2" />Clear</Button>
          </div>
          <div className="text-sm text-muted-foreground">Characters: {text.length} | Words: {text.trim() ? text.trim().split(/\s+/).length : 0} | Lines: {text.split('\n').length}</div>
        </div>
      </ToolLayout>
    </>
  );
};
export default NotepadOnline;
