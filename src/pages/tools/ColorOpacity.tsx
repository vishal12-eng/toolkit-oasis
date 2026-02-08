import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Hash } from "lucide-react";
import { toast } from "sonner";

const ColorOpacity = () => {
  const [hex, setHex] = useState("#00d2ff");
  const [opacity, setOpacity] = useState(50);

  const hexToRgba = (h: string, o: number) => {
    const c = h.replace("#", "");
    const r = parseInt(c.substring(0, 2), 16); const g = parseInt(c.substring(2, 4), 16); const b = parseInt(c.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${(o / 100).toFixed(2)})`;
  };

  const hexWithAlpha = (h: string, o: number) => {
    const alpha = Math.round((o / 100) * 255).toString(16).padStart(2, "0");
    return `${h}${alpha}`;
  };

  const rgba = hexToRgba(hex, opacity);
  const hex8 = hexWithAlpha(hex, opacity);

  return (
    <ToolLayout title="Color Opacity Generator" description="Generate RGBA colors and HEX with alpha from any color and opacity level" category="Image Tools" categoryPath="/category/image" keywords={["color opacity", "rgba generator", "alpha color", "transparent color"]} faqs={[
      { question: "What is color opacity?", answer: "Color opacity (or alpha) controls how transparent a color is. An opacity of 100% is fully opaque, while 0% is completely transparent. Values in between create semi-transparent effects." },
      { question: "What's the difference between RGBA and HEX8?", answer: "RGBA uses rgba(r, g, b, alpha) format with alpha as a decimal (0-1). HEX8 adds two characters to the standard 6-digit hex code representing alpha (00-FF). Both achieve the same result." },
      { question: "Which format should I use?", answer: "RGBA is more widely supported and readable. HEX8 is more compact. Both work in modern CSS. For older browsers, RGBA is safer as HEX8 support was added later." },
      { question: "Can I use opacity for overlays?", answer: "Yes! Semi-transparent colors are perfect for overlays, glass effects, shadows, and subtle backgrounds. Common values are 10-30% for subtle effects and 50-80% for prominent overlays." },
      { question: "How does this differ from CSS opacity?", answer: "CSS opacity property affects the entire element and its children. RGBA/HEX8 color opacity only affects that specific color, so text on a transparent background remains fully readable." }
    ]} howItWorks={[
      { step: 1, title: "Pick a Color", description: "Enter a HEX color code or use the color picker to select your base color." },
      { step: 2, title: "Adjust Opacity", description: "Use the slider to set the desired opacity level from 0% (transparent) to 100% (opaque)." },
      { step: 3, title: "Copy Code", description: "Copy the generated RGBA or HEX8 color code for use in your CSS, designs, or code." }
    ]}>
      <div className="space-y-6">
        <div className="flex gap-4 items-end">
          <div className="space-y-2"><label className="text-sm font-medium">Base Color</label><div className="flex gap-2"><input type="color" value={hex} onChange={(e) => setHex(e.target.value)} className="w-12 h-10 rounded cursor-pointer" /><Input value={hex} onChange={(e) => setHex(e.target.value)} className="font-mono w-32" /></div></div>
          <div className="space-y-2 flex-1"><label className="text-sm font-medium">Opacity: {opacity}%</label><input type="range" min="0" max="100" value={opacity} onChange={(e) => setOpacity(parseInt(e.target.value))} className="w-full accent-[hsl(var(--primary))]" /></div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-6 rounded-xl border border-border/50 text-center" style={{ background: `repeating-conic-gradient(#808080 0% 25%, transparent 0% 50%) 50% / 20px 20px` }}>
            <div className="w-full h-32 rounded-lg" style={{ backgroundColor: rgba }} />
          </div>
          <div className="space-y-3">
            {[{ l: "RGBA", v: rgba }, { l: "HEX8", v: hex8 }].map(f => (
              <div key={f.l} className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border/50">
                <div><span className="text-xs text-muted-foreground block">{f.l}</span><span className="font-mono text-sm">{f.v}</span></div>
                <Button variant="ghost" size="icon" onClick={() => { navigator.clipboard.writeText(f.v); toast.success("Copied!"); }}><Copy className="w-4 h-4" /></Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

export default ColorOpacity;
