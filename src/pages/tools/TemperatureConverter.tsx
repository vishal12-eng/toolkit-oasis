import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Helmet } from "react-helmet-async";
import { ArrowRightLeft } from "lucide-react";

const TemperatureConverter = () => {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");
  const [kelvin, setKelvin] = useState("");

  const handleCelsius = (value: string) => {
    setCelsius(value);
    if (value === "") {
      setFahrenheit("");
      setKelvin("");
      return;
    }
    const c = parseFloat(value);
    if (!isNaN(c)) {
      setFahrenheit(((c * 9/5) + 32).toFixed(2));
      setKelvin((c + 273.15).toFixed(2));
    }
  };

  const handleFahrenheit = (value: string) => {
    setFahrenheit(value);
    if (value === "") {
      setCelsius("");
      setKelvin("");
      return;
    }
    const f = parseFloat(value);
    if (!isNaN(f)) {
      const c = (f - 32) * 5/9;
      setCelsius(c.toFixed(2));
      setKelvin((c + 273.15).toFixed(2));
    }
  };

  const handleKelvin = (value: string) => {
    setKelvin(value);
    if (value === "") {
      setCelsius("");
      setFahrenheit("");
      return;
    }
    const k = parseFloat(value);
    if (!isNaN(k)) {
      const c = k - 273.15;
      setCelsius(c.toFixed(2));
      setFahrenheit(((c * 9/5) + 32).toFixed(2));
    }
  };

  const presets = [
    { label: "Water Freezing", c: 0 },
    { label: "Water Boiling", c: 100 },
    { label: "Body Temperature", c: 37 },
    { label: "Room Temperature", c: 20 },
    { label: "Absolute Zero", c: -273.15 }
  ];

  return (
    <>
      <Helmet>
        <title>Temperature Converter - Celsius, Fahrenheit, Kelvin | ToolHub</title>
        <meta name="description" content="Convert temperatures between Celsius, Fahrenheit, and Kelvin instantly. Free online temperature converter." />
        <meta name="keywords" content="temperature converter, celsius to fahrenheit, fahrenheit to celsius, kelvin converter" />
      </Helmet>
      <ToolLayout
        title="Temperature Converter"
        description="Convert between Celsius, Fahrenheit, and Kelvin"
        category="Unit Converters"
        categoryPath="/category/converters"
        keywords={["temperature", "celsius", "fahrenheit", "kelvin"]}
      >
        <div className="space-y-8">
          {/* Converters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Celsius (°C)</label>
              <input
                type="number"
                value={celsius}
                onChange={(e) => handleCelsius(e.target.value)}
                placeholder="0"
                className="input-field text-xl font-mono"
              />
            </div>
            <div className="hidden md:flex items-center justify-center">
              <ArrowRightLeft className="w-6 h-6 text-muted-foreground" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Fahrenheit (°F)</label>
              <input
                type="number"
                value={fahrenheit}
                onChange={(e) => handleFahrenheit(e.target.value)}
                placeholder="32"
                className="input-field text-xl font-mono"
              />
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-xs">
              <label className="block text-sm font-medium mb-2 text-center">Kelvin (K)</label>
              <input
                type="number"
                value={kelvin}
                onChange={(e) => handleKelvin(e.target.value)}
                placeholder="273.15"
                className="input-field text-xl font-mono text-center"
              />
            </div>
          </div>

          {/* Presets */}
          <div>
            <h3 className="text-sm font-medium mb-3">Quick Presets</h3>
            <div className="flex flex-wrap gap-2">
              {presets.map(preset => (
                <button
                  key={preset.label}
                  onClick={() => handleCelsius(preset.c.toString())}
                  className="px-4 py-2 bg-secondary rounded-lg text-sm hover:bg-secondary/80 transition-colors"
                >
                  {preset.label} ({preset.c}°C)
                </button>
              ))}
            </div>
          </div>

          {/* Formula Reference */}
          <div className="p-4 bg-secondary/50 rounded-lg">
            <h3 className="font-medium mb-3">Conversion Formulas</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground font-mono">
              <div>°F = (°C × 9/5) + 32</div>
              <div>°C = (°F - 32) × 5/9</div>
              <div>K = °C + 273.15</div>
            </div>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default TemperatureConverter;
