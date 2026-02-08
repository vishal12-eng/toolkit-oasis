import { useState, useEffect } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Monitor } from "lucide-react";

const ScreenResolutionTest = () => {
  const [info, setInfo] = useState({ width: 0, height: 0, availWidth: 0, availHeight: 0, colorDepth: 0, pixelRatio: 1, orientation: "" });

  useEffect(() => {
    const update = () => {
      setInfo({
        width: window.screen.width, height: window.screen.height,
        availWidth: window.screen.availWidth, availHeight: window.screen.availHeight,
        colorDepth: window.screen.colorDepth, pixelRatio: window.devicePixelRatio,
        orientation: window.screen.orientation?.type || "unknown"
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const items = [
    { label: "Screen Resolution", value: `${info.width} × ${info.height}` },
    { label: "Available Space", value: `${info.availWidth} × ${info.availHeight}` },
    { label: "Viewport Size", value: `${window.innerWidth} × ${window.innerHeight}` },
    { label: "Device Pixel Ratio", value: `${info.pixelRatio}x` },
    { label: "Effective Resolution", value: `${Math.round(info.width * info.pixelRatio)} × ${Math.round(info.height * info.pixelRatio)}` },
    { label: "Color Depth", value: `${info.colorDepth}-bit` },
    { label: "Orientation", value: info.orientation.replace(/-/g, " ") },
  ];

  return (
    <ToolLayout title="Screen Resolution Test" description="Check your screen resolution, viewport size, pixel ratio, and display details" category="Developer Tools" categoryPath="/category/developer" keywords={["screen resolution", "viewport size", "pixel ratio", "display test"]} faqs={[
      { question: "What is screen resolution?", answer: "Screen resolution refers to the number of pixels displayed horizontally and vertically on your screen (e.g., 1920×1080). Higher resolution means more detail and sharper images." },
      { question: "What is device pixel ratio?", answer: "Device pixel ratio (DPR) is the ratio between physical pixels and CSS pixels. A DPR of 2 means each CSS pixel is rendered using 4 physical pixels (2×2), resulting in sharper displays like Retina screens." },
      { question: "What's the difference between screen size and viewport?", answer: "Screen size is the total display resolution. Viewport is the visible area of the browser window, excluding toolbars and borders. Viewport is what matters for responsive web design." },
      { question: "Why does my resolution look different from what I expected?", answer: "Operating systems often use display scaling (125%, 150%, etc.) to make content more readable on high-DPI screens. This means your effective resolution differs from your native resolution." },
      { question: "How does this help with web development?", answer: "Knowing your screen specs helps with responsive design testing, ensuring your website looks good across different devices, and optimizing images for various pixel ratios." }
    ]} howItWorks={[
      { step: 1, title: "Open the Tool", description: "Your screen information is automatically detected using browser APIs. No installation needed." },
      { step: 2, title: "View Details", description: "See your screen resolution, viewport size, pixel ratio, color depth, and orientation in real time." },
      { step: 3, title: "Resize to Test", description: "Resize your browser window to see the viewport values update live, useful for responsive design testing." }
    ]}>
      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-4"><Monitor className="w-6 h-6 text-primary" /><h3 className="text-lg font-semibold">Your Display Information</h3></div>
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map(i => (
            <div key={i.label} className="p-5 rounded-xl bg-secondary/50 border border-border/50 flex justify-between items-center">
              <span className="text-sm text-muted-foreground">{i.label}</span>
              <span className="font-mono font-bold text-lg">{i.value}</span>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
};

export default ScreenResolutionTest;
