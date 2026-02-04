import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRightLeft } from "lucide-react";

const HeightConverter = () => {
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");
  const [cm, setCm] = useState("");

  const feetInchesToCm = () => {
    const totalInches = (parseFloat(feet) || 0) * 12 + (parseFloat(inches) || 0);
    return (totalInches * 2.54).toFixed(2);
  };

  const cmToFeetInches = () => {
    const totalInches = parseFloat(cm) / 2.54;
    const ft = Math.floor(totalInches / 12);
    const inch = (totalInches % 12).toFixed(1);
    return { feet: ft, inches: inch };
  };

  const handleFeetChange = (f: string, i: string) => {
    setFeet(f);
    setInches(i);
    const totalInches = (parseFloat(f) || 0) * 12 + (parseFloat(i) || 0);
    setCm((totalInches * 2.54).toFixed(2));
  };

  const handleCmChange = (c: string) => {
    setCm(c);
    const totalInches = parseFloat(c) / 2.54;
    setFeet(Math.floor(totalInches / 12).toString());
    setInches((totalInches % 12).toFixed(1));
  };

  return (
    <ToolLayout
      title="Height Converter"
      description="Convert height between feet/inches and centimeters"
      category="Unit Converters"
      categoryPath="/category/converters"
      keywords={["height converter", "feet to cm", "cm to feet", "height calculator"]}
      faqs={[
        { question: "How tall is 6 feet in cm?", answer: "6 feet equals 182.88 cm or about 183 cm." },
        { question: "How tall is 170 cm in feet?", answer: "170 cm is approximately 5 feet 7 inches." }
      ]}
      howItWorks={[
        { step: 1, title: "Enter Height", description: "Input in either format" },
        { step: 2, title: "Auto Convert", description: "See the conversion instantly" },
        { step: 3, title: "Use Result", description: "Copy the converted value" }
      ]}
    >
      <div className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-secondary/50 rounded-lg">
            <h3 className="font-semibold mb-4">Feet & Inches</h3>
            <div className="flex gap-4">
              <div className="flex-1">
                <Label>Feet</Label>
                <Input
                  type="number"
                  value={feet}
                  onChange={(e) => handleFeetChange(e.target.value, inches)}
                  placeholder="5"
                  className="mt-2"
                />
              </div>
              <div className="flex-1">
                <Label>Inches</Label>
                <Input
                  type="number"
                  value={inches}
                  onChange={(e) => handleFeetChange(feet, e.target.value)}
                  placeholder="10"
                  className="mt-2"
                />
              </div>
            </div>
          </div>

          <div className="p-6 bg-secondary/50 rounded-lg">
            <h3 className="font-semibold mb-4">Centimeters</h3>
            <div>
              <Label>CM</Label>
              <Input
                type="number"
                value={cm}
                onChange={(e) => handleCmChange(e.target.value)}
                placeholder="178"
                className="mt-2"
              />
            </div>
          </div>
        </div>

        <div className="p-6 bg-primary/10 rounded-lg text-center">
          <div className="flex items-center justify-center gap-4">
            <div>
              <p className="text-3xl font-bold">{feet || 0}'{inches || 0}"</p>
              <p className="text-sm text-muted-foreground">Feet & Inches</p>
            </div>
            <ArrowRightLeft className="w-6 h-6 text-muted-foreground" />
            <div>
              <p className="text-3xl font-bold">{cm || 0} cm</p>
              <p className="text-sm text-muted-foreground">Centimeters</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-muted/50 rounded-lg">
          <h4 className="font-semibold mb-2">Common Heights</h4>
          <div className="grid grid-cols-3 gap-2 text-sm">
            <p>5'0" = 152 cm</p>
            <p>5'6" = 168 cm</p>
            <p>6'0" = 183 cm</p>
            <p>5'3" = 160 cm</p>
            <p>5'9" = 175 cm</p>
            <p>6'3" = 191 cm</p>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

export default HeightConverter;
