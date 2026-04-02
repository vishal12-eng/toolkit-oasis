import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const ScientificCalculator = () => {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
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
    setExpression(display + op);
    setNewNumber(true);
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
      case "1/x": result = num !== 0 ? 1 / num : NaN; break;
      case "abs": result = Math.abs(num); break;
      case "fact": result = factorial(num); break;
      case "pi": result = Math.PI; break;
      case "e": result = Math.E; break;
      case "negate": result = -num; break;
      default: return;
    }

    setDisplay(isNaN(result) || !isFinite(result) ? "Error" : result.toString());
    setNewNumber(true);
  };

  const factorial = (n: number): number => {
    if (n < 0 || !Number.isInteger(n)) return NaN;
    if (n > 170) return Infinity;
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
  };

  // Safe expression evaluator (no eval)
  const safeEvaluate = (expr: string): number => {
    // Tokenize
    const tokens: (number | string)[] = [];
    let i = 0;
    while (i < expr.length) {
      if (expr[i] === ' ') { i++; continue; }
      if ('0123456789.'.includes(expr[i])) {
        let numStr = '';
        while (i < expr.length && '0123456789.'.includes(expr[i])) {
          numStr += expr[i++];
        }
        tokens.push(parseFloat(numStr));
      } else if ('+-*/%^'.includes(expr[i])) {
        tokens.push(expr[i]);
        i++;
        if (expr[i] === '*' && tokens[tokens.length - 1] === '*') {
          tokens.pop();
          tokens.push('^');
          i++;
        }
      } else if (expr[i] === '(' || expr[i] === ')') {
        tokens.push(expr[i++]);
      } else {
        i++;
      }
    }

    // Simple recursive descent parser
    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];

    const parseExpr = (): number => {
      let left = parseTerm();
      while (peek() === '+' || peek() === '-') {
        const op = consume() as string;
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    };

    const parseTerm = (): number => {
      let left = parsePower();
      while (peek() === '*' || peek() === '/' || peek() === '%') {
        const op = consume() as string;
        const right = parsePower();
        if (op === '*') left *= right;
        else if (op === '/') left = right !== 0 ? left / right : NaN;
        else left %= right;
      }
      return left;
    };

    const parsePower = (): number => {
      let base = parseUnary();
      while (peek() === '^') {
        consume();
        const exp = parseUnary();
        base = Math.pow(base, exp);
      }
      return base;
    };

    const parseUnary = (): number => {
      if (peek() === '-') {
        consume();
        return -parsePrimary();
      }
      if (peek() === '+') {
        consume();
        return parsePrimary();
      }
      return parsePrimary();
    };

    const parsePrimary = (): number => {
      if (peek() === '(') {
        consume(); // (
        const val = parseExpr();
        if (peek() === ')') consume(); // )
        return val;
      }
      const val = consume();
      if (typeof val === 'number') return val;
      return NaN;
    };

    return parseExpr();
  };

  const calculate = () => {
    try {
      const fullExpr = expression + display;
      const result = safeEvaluate(fullExpr);
      if (isNaN(result) || !isFinite(result)) {
        setDisplay("Error");
      } else {
        setDisplay(result.toString());
      }
      setExpression("");
      setNewNumber(true);
    } catch {
      setDisplay("Error");
      setExpression("");
      setNewNumber(true);
    }
  };

  const clear = () => {
    setDisplay("0");
    setExpression("");
    setNewNumber(true);
  };

  const buttonClass = "h-12 text-lg font-medium";

  return (
    <>
      <Helmet>
        <title>Scientific Calculator - Advanced Math | Toolnix</title>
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
              {expression && (
                <div className="text-right text-sm text-muted-foreground font-mono mb-1 overflow-x-auto">
                  {expression}
                </div>
              )}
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
            <Button variant="secondary" className={buttonClass} onClick={() => { setDisplay(display + "("); setNewNumber(false); }}>(</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => { setDisplay(display + ")"); setNewNumber(false); }}>)</Button>
            <Button variant="destructive" className={buttonClass} onClick={clear}>C</Button>

            <Button variant="outline" className={buttonClass} onClick={() => handleNumber("7")}>7</Button>
            <Button variant="outline" className={buttonClass} onClick={() => handleNumber("8")}>8</Button>
            <Button variant="outline" className={buttonClass} onClick={() => handleNumber("9")}>9</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator("/")}>/</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator("^")}>^</Button>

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
            <Button variant="outline" className={buttonClass} onClick={() => handleFunction("negate")}>±</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator("+")}>+</Button>
            <Button className={buttonClass} onClick={calculate}>=</Button>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default ScientificCalculator;
