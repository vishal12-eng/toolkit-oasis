import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Upload, Download, Smartphone, Monitor, Tablet } from "lucide-react";

const devices = [
  { id: "iphone", name: "iPhone 14 Pro", width: 390, height: 844, icon: Smartphone, frame: "rounded-[45px]", bezel: 12 },
  { id: "ipad", name: "iPad Pro", width: 834, height: 1194, icon: Tablet, frame: "rounded-[20px]", bezel: 20 },
  { id: "macbook", name: "MacBook Pro", width: 1440, height: 900, icon: Monitor, frame: "rounded-t-lg", bezel: 8 },
  { id: "browser", name: "Browser Window", width: 1200, height: 800, icon: Monitor, frame: "rounded-lg", bezel: 0 },
];

const gradients = [
  { name: "Ocean", value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
  { name: "Sunset", value: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
  { name: "Forest", value: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)" },
  { name: "Night", value: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)" },
  { name: "Coral", value: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)" },
  { name: "Sky", value: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)" },
];

const ScreenshotMockup = () => {
  const [image, setImage] = useState<string | null>(null);
  const [device, setDevice] = useState(devices[0]);
  const [background, setBackground] = useState(gradients[0].value);
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleDownload = async () => {
    if (!canvasRef.current || !image) {
      toast.error("Please upload an image first");
      return;
    }

    try {
      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(canvasRef.current, {
        backgroundColor: null,
        scale: 2,
      });
      
      const link = document.createElement("a");
      link.download = `mockup-${device.id}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      toast.success("Mockup downloaded!");
    } catch {
      toast.error("Failed to generate mockup");
    }
  };

  const DeviceIcon = device.icon;

  return (
    <>
      <Helmet>
        <title>Screenshot Mockup Generator - Device Frames | Toolnix</title>
        <meta name="description" content="Create beautiful device mockups for your screenshots. Place images in iPhone, iPad, MacBook frames with stunning backgrounds." />
        <meta name="keywords" content="mockup generator, device frame, screenshot mockup, iphone mockup, presentation" />
      </Helmet>
      <ToolLayout
        title="Screenshot Mockup Generator"
        description="Create beautiful device mockups for your screenshots"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["mockup", "screenshot", "device", "frame", "presentation"]}
      >
        <div className="space-y-6">
          {/* Upload */}
          <Card className="border-border/50">
            <CardContent className="p-6">
              <Label className="mb-3 block">Upload Screenshot</Label>
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-secondary/30 transition-colors">
                <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                <span className="text-sm text-muted-foreground">Click to upload image</span>
                <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
              </label>
            </CardContent>
          </Card>

          {/* Options */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="border-border/50">
              <CardContent className="p-4">
                <Label className="mb-2 block">Device Frame</Label>
                <Select value={device.id} onValueChange={(v) => setDevice(devices.find((d) => d.id === v)!)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {devices.map((d) => (
                      <SelectItem key={d.id} value={d.id}>
                        <span className="flex items-center gap-2">
                          <d.icon className="h-4 w-4" />
                          {d.name}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-4">
                <Label className="mb-2 block">Background</Label>
                <div className="flex gap-2 flex-wrap">
                  {gradients.map((g) => (
                    <button
                      key={g.name}
                      onClick={() => setBackground(g.value)}
                      className={`w-8 h-8 rounded-full border-2 ${background === g.value ? "border-primary" : "border-transparent"}`}
                      style={{ background: g.value }}
                      title={g.name}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Preview */}
          <Card className="border-border/50 overflow-hidden">
            <CardContent className="p-0">
              <div
                ref={canvasRef}
                className="flex items-center justify-center p-12 min-h-[400px]"
                style={{ background }}
              >
                <div
                  className={`bg-gray-900 shadow-2xl ${device.frame}`}
                  style={{ padding: device.bezel }}
                >
                  {device.id === "browser" && (
                    <div className="bg-gray-800 rounded-t-lg px-4 py-2 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                      </div>
                      <div className="flex-1 bg-gray-700 rounded h-6 mx-4" />
                    </div>
                  )}
                  <div
                    className="bg-secondary/20 flex items-center justify-center overflow-hidden"
                    style={{
                      width: Math.min(device.width * 0.3, 400),
                      height: Math.min(device.height * 0.3, 500),
                    }}
                  >
                    {image ? (
                      <img src={image} alt="Screenshot" className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center text-muted-foreground p-4">
                        <DeviceIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Upload a screenshot</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Download */}
          <Button onClick={handleDownload} disabled={!image} className="w-full">
            <Download className="h-4 w-4 mr-2" />
            Download Mockup
          </Button>
        </div>
      </ToolLayout>
    </>
  );
};

export default ScreenshotMockup;
