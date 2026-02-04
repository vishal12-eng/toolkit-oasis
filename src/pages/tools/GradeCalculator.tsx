import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, Calculator } from "lucide-react";
import { toast } from "sonner";

interface Grade {
  id: number;
  name: string;
  score: string;
  weight: string;
}

const GradeCalculator = () => {
  const [grades, setGrades] = useState<Grade[]>([
    { id: 1, name: "Assignment 1", score: "", weight: "20" }
  ]);
  const [result, setResult] = useState<{ weighted: number; letter: string } | null>(null);

  const addGrade = () => {
    setGrades([...grades, { id: Date.now(), name: `Assignment ${grades.length + 1}`, score: "", weight: "" }]);
  };

  const removeGrade = (id: number) => {
    if (grades.length === 1) return;
    setGrades(grades.filter(g => g.id !== id));
  };

  const updateGrade = (id: number, field: keyof Grade, value: string) => {
    setGrades(grades.map(g => g.id === id ? { ...g, [field]: value } : g));
  };

  const calculate = () => {
    let totalWeight = 0;
    let weightedSum = 0;

    grades.forEach(g => {
      const score = parseFloat(g.score);
      const weight = parseFloat(g.weight);
      if (!isNaN(score) && !isNaN(weight)) {
        weightedSum += score * weight;
        totalWeight += weight;
      }
    });

    if (totalWeight === 0) {
      toast.error("Please enter valid scores and weights");
      return;
    }

    const weighted = weightedSum / totalWeight;
    let letter = "F";
    if (weighted >= 90) letter = "A";
    else if (weighted >= 80) letter = "B";
    else if (weighted >= 70) letter = "C";
    else if (weighted >= 60) letter = "D";

    setResult({ weighted: Math.round(weighted * 100) / 100, letter });
  };

  return (
    <ToolLayout
      title="Grade Calculator"
      description="Calculate weighted grades and final scores"
      category="Math & Calculators"
      categoryPath="/category/math"
      keywords={["grade calculator", "weighted grades", "final grade", "school grades"]}
      faqs={[
        { question: "How are weighted grades calculated?", answer: "Each grade is multiplied by its weight, then divided by total weight." },
        { question: "What grading scale is used?", answer: "Standard US scale: A (90+), B (80-89), C (70-79), D (60-69), F (<60)." }
      ]}
      howItWorks={[
        { step: 1, title: "Add Assignments", description: "Enter each grade and its weight" },
        { step: 2, title: "Calculate", description: "Get your weighted average" },
        { step: 3, title: "View Result", description: "See your final grade and letter" }
      ]}
    >
      <div className="space-y-6">
        <div className="space-y-4">
          {grades.map((grade) => (
            <div key={grade.id} className="flex gap-4 items-end">
              <div className="flex-1">
                <Label className="text-xs">Assignment</Label>
                <Input
                  value={grade.name}
                  onChange={(e) => updateGrade(grade.id, "name", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="w-24">
                <Label className="text-xs">Score (%)</Label>
                <Input
                  type="number"
                  value={grade.score}
                  onChange={(e) => updateGrade(grade.id, "score", e.target.value)}
                  placeholder="85"
                  className="mt-1"
                />
              </div>
              <div className="w-24">
                <Label className="text-xs">Weight (%)</Label>
                <Input
                  type="number"
                  value={grade.weight}
                  onChange={(e) => updateGrade(grade.id, "weight", e.target.value)}
                  placeholder="20"
                  className="mt-1"
                />
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeGrade(grade.id)}
                disabled={grades.length === 1}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        <div className="flex gap-4">
          <Button variant="outline" onClick={addGrade}>
            <Plus className="w-4 h-4 mr-2" />
            Add Assignment
          </Button>
          <Button onClick={calculate}>
            <Calculator className="w-4 h-4 mr-2" />
            Calculate Grade
          </Button>
        </div>

        {result && (
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-6 bg-secondary/50 rounded-lg text-center">
              <p className="text-sm text-muted-foreground mb-2">Weighted Average</p>
              <p className="text-5xl font-bold">{result.weighted}%</p>
            </div>
            <div className="p-6 bg-primary/10 rounded-lg text-center">
              <p className="text-sm text-muted-foreground mb-2">Letter Grade</p>
              <p className="text-5xl font-bold text-primary">{result.letter}</p>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default GradeCalculator;
