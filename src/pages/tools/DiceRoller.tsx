import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import { Dices } from "lucide-react";

const DICE_TYPES = [
  { sides: 4, name: "D4" },
  { sides: 6, name: "D6" },
  { sides: 8, name: "D8" },
  { sides: 10, name: "D10" },
  { sides: 12, name: "D12" },
  { sides: 20, name: "D20" },
  { sides: 100, name: "D100" },
];

const DiceRoller = () => {
  const [diceType, setDiceType] = useState("6");
  const [numDice, setNumDice] = useState("1");
  const [results, setResults] = useState<number[]>([]);
  const [rolling, setRolling] = useState(false);

  const roll = () => {
    setRolling(true);
    const sides = parseInt(diceType);
    const count = parseInt(numDice);
    
    setTimeout(() => {
      const rolls = Array.from({ length: count }, () => Math.floor(Math.random() * sides) + 1);
      setResults(rolls);
      setRolling(false);
    }, 500);
  };

  const total = results.reduce((a, b) => a + b, 0);

  return (
    <>
      <Helmet>
        <title>Dice Roller - Roll Virtual Dice Online | ToolBox Pro</title>
        <meta name="description" content="Roll virtual dice for D&D, board games, or any occasion. Supports D4, D6, D8, D10, D12, D20, and D100." />
      </Helmet>
      <ToolLayout
        title="Dice Roller"
        description="Roll virtual dice"
        category="Generators"
        categoryPath="/category/generators"
        keywords={["dice", "roll", "random", "game"]}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="mb-2 block">Dice Type</Label>
              <Select value={diceType} onValueChange={setDiceType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {DICE_TYPES.map(d => (
                    <SelectItem key={d.sides} value={d.sides.toString()}>
                      {d.name} ({d.sides} sides)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-2 block">Number of Dice</Label>
              <Select value={numDice} onValueChange={setNumDice}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 8, 10].map(n => (
                    <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button onClick={roll} size="lg" className="w-full" disabled={rolling}>
            <Dices className={`w-5 h-5 mr-2 ${rolling ? 'animate-spin' : ''}`} />
            {rolling ? "Rolling..." : `Roll ${numDice}D${diceType}`}
          </Button>

          <AnimatePresence mode="wait">
            {results.length > 0 && (
              <motion.div
                key={results.join(',')}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="p-6 bg-secondary rounded-xl text-center"
              >
                <div className="flex justify-center gap-4 flex-wrap mb-4">
                  {results.map((result, i) => (
                    <motion.div
                      key={i}
                      initial={{ rotateY: 180 }}
                      animate={{ rotateY: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="w-16 h-16 bg-gradient-to-br from-primary to-primary/50 rounded-xl flex items-center justify-center text-2xl font-bold text-primary-foreground shadow-lg"
                    >
                      {result}
                    </motion.div>
                  ))}
                </div>
                {results.length > 1 && (
                  <p className="text-xl">
                    Total: <span className="font-bold text-primary">{total}</span>
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-2 flex-wrap justify-center">
            {DICE_TYPES.map(d => (
              <button
                key={d.sides}
                onClick={() => { setDiceType(d.sides.toString()); setNumDice("1"); }}
                className="px-4 py-2 bg-secondary hover:bg-secondary/80 rounded-lg text-sm transition-colors"
              >
                {d.name}
              </button>
            ))}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default DiceRoller;
