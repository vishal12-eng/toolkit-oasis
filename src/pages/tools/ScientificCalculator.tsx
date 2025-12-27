import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const ScientificCalculator = () => {
  const [display, setDisplay] = useState("0");
  const [memory, setMemory] = useState(0);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num: string) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const handleOperator = (op: string) => {
    setDisplay(display + op);
    setNewNumber(false);
  };

  const handleFunction = (fn: string) => {
    const num = parseFloat(display);
    let result: number;

    switch (fn) {
      case "sin": result = Math.sin(num * Math.PI / 180); break;
      case "cos": result = Math.cos(num * Math.PI / 180); break;
      case "tan": result = Math.tan(num * Math.PI / 180); break;
      case "sqrt": result = Math.sqrt(num); break;
      case "log": result = Math.log10(num); break;
      case "ln": result = Math.log(num); break;
      case "exp": result = Math.exp(num); break;
      case "pow2": result = Math.pow(num, 2); break;
      case "pow3": result = Math.pow(num, 3); break;
      case "1/x": result = 1 / num; break;
      case "abs": result = Math.abs(num); break;
      case "fact": result = factorial(num); break;
      case "pi": result = Math.PI; break;
      case "e": result = Math.E; break;
      default: return;
    }

    setDisplay(result.toString());
    setNewNumber(true);
  };

  const factorial = (n: number): number => {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
  };

  const calculate = () => {
    try {
      const result = eval(display);
      setDisplay(result.toString());
      setNewNumber(true);
    } catch {
      setDisplay("Error");
      setNewNumber(true);
    }
  };

  const clear = () => {
    setDisplay("0");
    setNewNumber(true);
  };

  const buttonClass = "h-12 text-lg font-medium";

  return (
    <>
      <Helmet>
        <title>Scientific Calculator - Advanced Math | ToolBox Pro</title>
        <meta name="description" content="Advanced scientific calculator with trigonometry, logarithms, and more. Free online calculator." />
      </Helmet>
      <ToolLayout
        title="Scientific Calculator"
        description="Advanced scientific calculations"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["scientific", "calculator", "math", "trigonometry"]}
      >
        <div className="max-w-md mx-auto space-y-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-right text-3xl font-mono bg-secondary p-4 rounded-lg overflow-x-auto">
                {display}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-5 gap-2">
            <Button variant="secondary" className={buttonClass} onClick={() => handleFunction("sin")}>sin</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleFunction("cos")}>cos</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleFunction("tan")}>tan</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleFunction("log")}>log</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleFunction("ln")}>ln</Button>

            <Button variant="secondary" className={buttonClass} onClick={() => handleFunction("sqrt")}>√</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleFunction("pow2")}>x²</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleFunction("pow3")}>x³</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleFunction("1/x")}>1/x</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleFunction("fact")}>n!</Button>

            <Button variant="secondary" className={buttonClass} onClick={() => handleFunction("pi")}>π</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleFunction("e")}>e</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator("(")}>(</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator(")")}>)</Button>
            <Button variant="destructive" className={buttonClass} onClick={clear}>C</Button>

            <Button variant="outline" className={buttonClass} onClick={() => handleNumber("7")}>7</Button>
            <Button variant="outline" className={buttonClass} onClick={() => handleNumber("8")}>8</Button>
            <Button variant="outline" className={buttonClass} onClick={() => handleNumber("9")}>9</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator("/")}>/</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator("**")}>^</Button>

            <Button variant="outline" className={buttonClass} onClick={() => handleNumber("4")}>4</Button>
            <Button variant="outline" className={buttonClass} onClick={() => handleNumber("5")}>5</Button>
            <Button variant="outline" className={buttonClass} onClick={() => handleNumber("6")}>6</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator("*")}>×</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator("%")}>%</Button>

            <Button variant="outline" className={buttonClass} onClick={() => handleNumber("1")}>1</Button>
            <Button variant="outline" className={buttonClass} onClick={() => handleNumber("2")}>2</Button>
            <Button variant="outline" className={buttonClass} onClick={() => handleNumber("3")}>3</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator("-")}>-</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleFunction("abs")}>|x|</Button>

            <Button variant="outline" className={buttonClass} onClick={() => handleNumber("0")}>0</Button>
            <Button variant="outline" className={buttonClass} onClick={() => handleNumber(".")}>.</Button>
            <Button variant="outline" className={buttonClass} onClick={() => handleOperator("*-1")}>±</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator("+")}>+</Button>
            <Button className={buttonClass} onClick={calculate}>=</Button>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default ScientificCalculator;
