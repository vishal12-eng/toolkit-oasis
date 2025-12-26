import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Helmet } from "react-helmet-async";
import { Calculator } from "lucide-react";

const PercentageCalculator = () => {
  const [calc1Value, setCalc1Value] = useState("");
  const [calc1Percent, setCalc1Percent] = useState("");
  const [calc1Result, setCalc1Result] = useState("");

  const [calc2Part, setCalc2Part] = useState("");
  const [calc2Whole, setCalc2Whole] = useState("");
  const [calc2Result, setCalc2Result] = useState("");

  const [calc3Original, setCalc3Original] = useState("");
  const [calc3Percent, setCalc3Percent] = useState("");
  const [calc3Result, setCalc3Result] = useState("");

  const [calc4From, setCalc4From] = useState("");
  const [calc4To, setCalc4To] = useState("");
  const [calc4Result, setCalc4Result] = useState("");

  // What is X% of Y?
  const calculate1 = () => {
    const value = parseFloat(calc1Value);
    const percent = parseFloat(calc1Percent);
    if (!isNaN(value) && !isNaN(percent)) {
      setCalc1Result(((percent / 100) * value).toFixed(2));
    }
  };

  // X is what % of Y?
  const calculate2 = () => {
    const part = parseFloat(calc2Part);
    const whole = parseFloat(calc2Whole);
    if (!isNaN(part) && !isNaN(whole) && whole !== 0) {
      setCalc2Result(((part / whole) * 100).toFixed(2));
    }
  };

  // X increased/decreased by Y%
  const calculate3 = (increase: boolean) => {
    const original = parseFloat(calc3Original);
    const percent = parseFloat(calc3Percent);
    if (!isNaN(original) && !isNaN(percent)) {
      const change = (percent / 100) * original;
      setCalc3Result((increase ? original + change : original - change).toFixed(2));
    }
  };

  // Percentage change from X to Y
  const calculate4 = () => {
    const from = parseFloat(calc4From);
    const to = parseFloat(calc4To);
    if (!isNaN(from) && !isNaN(to) && from !== 0) {
      setCalc4Result((((to - from) / Math.abs(from)) * 100).toFixed(2));
    }
  };

  return (
    <>
      <Helmet>
        <title>Percentage Calculator - Calculate Percentages Online | ToolHub</title>
        <meta name="description" content="Free online percentage calculator. Calculate percentages, percentage change, and percentage of a number easily." />
        <meta name="keywords" content="percentage calculator, calculate percent, percentage change, percent of number" />
      </Helmet>
      <ToolLayout
        title="Percentage Calculator"
        description="Calculate percentages quickly and easily"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["percentage", "calculator", "percent", "math"]}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Calculator 1: What is X% of Y? */}
          <div className="p-5 bg-secondary/30 rounded-xl space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Calculator className="w-4 h-4 text-primary" />
              What is X% of Y?
            </h3>
            <div className="flex items-center gap-2">
              <span>What is</span>
              <input
                type="number"
                value={calc1Percent}
                onChange={(e) => setCalc1Percent(e.target.value)}
                className="input-field w-20 text-center"
                placeholder="10"
              />
              <span>% of</span>
              <input
                type="number"
                value={calc1Value}
                onChange={(e) => setCalc1Value(e.target.value)}
                className="input-field w-24 text-center"
                placeholder="200"
              />
              <span>?</span>
            </div>
            <button onClick={calculate1} className="btn-primary w-full">Calculate</button>
            {calc1Result && (
              <div className="text-center text-2xl font-bold text-primary">{calc1Result}</div>
            )}
          </div>

          {/* Calculator 2: X is what % of Y? */}
          <div className="p-5 bg-secondary/30 rounded-xl space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Calculator className="w-4 h-4 text-primary" />
              X is what % of Y?
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <input
                type="number"
                value={calc2Part}
                onChange={(e) => setCalc2Part(e.target.value)}
                className="input-field w-20 text-center"
                placeholder="25"
              />
              <span>is what % of</span>
              <input
                type="number"
                value={calc2Whole}
                onChange={(e) => setCalc2Whole(e.target.value)}
                className="input-field w-24 text-center"
                placeholder="200"
              />
              <span>?</span>
            </div>
            <button onClick={calculate2} className="btn-primary w-full">Calculate</button>
            {calc2Result && (
              <div className="text-center text-2xl font-bold text-primary">{calc2Result}%</div>
            )}
          </div>

          {/* Calculator 3: Increase/Decrease by % */}
          <div className="p-5 bg-secondary/30 rounded-xl space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Calculator className="w-4 h-4 text-primary" />
              Increase/Decrease by %
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <input
                type="number"
                value={calc3Original}
                onChange={(e) => setCalc3Original(e.target.value)}
                className="input-field w-24 text-center"
                placeholder="100"
              />
              <span>changed by</span>
              <input
                type="number"
                value={calc3Percent}
                onChange={(e) => setCalc3Percent(e.target.value)}
                className="input-field w-20 text-center"
                placeholder="15"
              />
              <span>%</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => calculate3(true)} className="btn-primary flex-1">+ Increase</button>
              <button onClick={() => calculate3(false)} className="btn-secondary flex-1">- Decrease</button>
            </div>
            {calc3Result && (
              <div className="text-center text-2xl font-bold text-primary">{calc3Result}</div>
            )}
          </div>

          {/* Calculator 4: Percentage Change */}
          <div className="p-5 bg-secondary/30 rounded-xl space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Calculator className="w-4 h-4 text-primary" />
              Percentage Change
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <span>From</span>
              <input
                type="number"
                value={calc4From}
                onChange={(e) => setCalc4From(e.target.value)}
                className="input-field w-24 text-center"
                placeholder="80"
              />
              <span>to</span>
              <input
                type="number"
                value={calc4To}
                onChange={(e) => setCalc4To(e.target.value)}
                className="input-field w-24 text-center"
                placeholder="100"
              />
            </div>
            <button onClick={calculate4} className="btn-primary w-full">Calculate</button>
            {calc4Result && (
              <div className="text-center text-2xl font-bold text-primary">
                {parseFloat(calc4Result) >= 0 ? "+" : ""}{calc4Result}%
              </div>
            )}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default PercentageCalculator;
