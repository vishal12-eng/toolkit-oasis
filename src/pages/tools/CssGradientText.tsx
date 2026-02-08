import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy } from "lucide-react";
import { toast } from "sonner";

const CssGradientText = () => {
  const [text, setText] = useState("Gradient Text");
  const [color1, setColor1] = useState("#00d2ff");
  const [color2, setColor2] = useState("#a855f7");
  const [angle, setAngle] = useState("135");
  const [fontSize, setFontSize] = useState("48");

  const css = `background: linear-gradient(${angle}deg, ${color1}, ${color2});\n-webkit-background-clip: text;\n-webkit-text-fill-color: transparent;\nbackground-clip: text;`;

  return (
    <ToolLayout title="CSS Gradient Text Generator" description="Create stunning gradient text effects with live preview and copy-ready CSS code" category="Image Tools" categoryPath="/category/image" keywords={["gradient text", "css gradient", "text effect", "web design"]} faqs={[
      { question: "How does CSS gradient text work?", answer: "CSS gradient text works by applying a gradient as the background of a text element, then using background-clip: text and -webkit-text-fill-color: transparent to make only the text show the gradient, creating a colorful text effect." },
      { question: "Is gradient text supported in all browsers?", answer: "Gradient text using background-clip: text is supported in all modern browsers including Chrome, Firefox, Safari, and Edge. The -webkit prefix ensures compatibility with WebKit-based browsers." },
      { question: "Can I use more than two colors?", answer: "Yes, CSS gradients support multiple color stops. This tool uses two colors for simplicity, but you can manually add more colors to the generated CSS code for more complex gradients." },
      { question: "Does gradient text affect SEO?", answer: "No, gradient text is purely visual and doesn't affect SEO. The text content remains readable by search engines. However, ensure sufficient contrast for accessibility compliance." },
      { question: "Can I animate gradient text?", answer: "Yes, you can animate gradient text using CSS animations with background-size and background-position properties, creating a moving gradient effect that's visually striking." }
    ]} howItWorks={[
      { step: 1, title: "Enter Your Text", description: "Type the text you want to display with a gradient effect. Adjust font size for accurate preview." },
      { step: 2, title: "Choose Colors & Angle", description: "Pick two gradient colors and set the angle direction. See the result update in real time." },
      { step: 3, title: "Copy the CSS", description: "Copy the generated CSS code and apply it to any text element in your website or application." }
    ]}>
      <div className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2"><label className="text-sm font-medium">Text</label><Input value={text} onChange={(e) => setText(e.target.value)} /></div>
          <div className="space-y-2"><label className="text-sm font-medium">Font Size (px)</label><Input type="number" value={fontSize} onChange={(e) => setFontSize(e.target.value)} /></div>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="space-y-2"><label className="text-sm font-medium">Color 1</label><div className="flex gap-2"><input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} className="w-12 h-10 rounded cursor-pointer" /><Input value={color1} onChange={(e) => setColor1(e.target.value)} className="font-mono" /></div></div>
          <div className="space-y-2"><label className="text-sm font-medium">Color 2</label><div className="flex gap-2"><input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} className="w-12 h-10 rounded cursor-pointer" /><Input value={color2} onChange={(e) => setColor2(e.target.value)} className="font-mono" /></div></div>
          <div className="space-y-2"><label className="text-sm font-medium">Angle (°)</label><Input type="number" value={angle} onChange={(e) => setAngle(e.target.value)} min="0" max="360" /></div>
        </div>
        <div className="p-8 rounded-xl bg-secondary/50 border border-border/50 text-center">
          <span style={{ fontSize: `${fontSize}px`, fontWeight: "bold", fontFamily: "var(--font-heading)", background: `linear-gradient(${angle}deg, ${color1}, ${color2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{text || "Preview"}</span>
        </div>
        <div className="relative"><pre className="p-4 rounded-xl bg-secondary/80 font-mono text-sm overflow-x-auto">{css}</pre><Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => { navigator.clipboard.writeText(css); toast.success("CSS copied!"); }}><Copy className="w-4 h-4" /></Button></div>
      </div>
    </ToolLayout>
  );
};

export default CssGradientText;
