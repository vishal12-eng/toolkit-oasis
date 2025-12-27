import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";

interface Course {
  name: string;
  credits: string;
  grade: string;
}

const GpaCalculator = () => {
  const [courses, setCourses] = useState<Course[]>([
    { name: "Course 1", credits: "3", grade: "4.0" }
  ]);

  const gradePoints: Record<string, number> = {
    "4.0": 4.0, "3.7": 3.7, "3.3": 3.3, "3.0": 3.0,
    "2.7": 2.7, "2.3": 2.3, "2.0": 2.0, "1.7": 1.7,
    "1.3": 1.3, "1.0": 1.0, "0.0": 0.0
  };

  const addCourse = () => {
    setCourses([...courses, { name: `Course ${courses.length + 1}`, credits: "3", grade: "4.0" }]);
  };

  const removeCourse = (index: number) => {
    setCourses(courses.filter((_, i) => i !== index));
  };

  const updateCourse = (index: number, field: keyof Course, value: string) => {
    const updated = [...courses];
    updated[index][field] = value;
    setCourses(updated);
  };

  const calculateGpa = () => {
    let totalPoints = 0;
    let totalCredits = 0;

    courses.forEach(course => {
      const credits = parseFloat(course.credits) || 0;
      const points = gradePoints[course.grade] || 0;
      totalPoints += credits * points;
      totalCredits += credits;
    });

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
  };

  return (
    <>
      <Helmet>
        <title>GPA Calculator - Calculate Grade Point Average | ToolBox Pro</title>
        <meta name="description" content="Calculate your GPA based on courses and grades. Free online GPA calculator." />
      </Helmet>
      <ToolLayout
        title="GPA Calculator"
        description="Calculate your grade point average"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["gpa", "grade", "calculator", "college"]}
      >
        <div className="space-y-6">
          <div className="space-y-3">
            {courses.map((course, index) => (
              <div key={index} className="flex gap-2 items-end">
                <div className="flex-1">
                  <Label className="text-xs">Course Name</Label>
                  <Input
                    value={course.name}
                    onChange={(e) => updateCourse(index, "name", e.target.value)}
                  />
                </div>
                <div className="w-24">
                  <Label className="text-xs">Credits</Label>
                  <Input
                    type="number"
                    value={course.credits}
                    onChange={(e) => updateCourse(index, "credits", e.target.value)}
                  />
                </div>
                <div className="w-24">
                  <Label className="text-xs">Grade</Label>
                  <Select value={course.grade} onValueChange={(v) => updateCourse(index, "grade", v)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(gradePoints).map(([grade]) => (
                        <SelectItem key={grade} value={grade}>{grade}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button variant="ghost" size="icon" onClick={() => removeCourse(index)} disabled={courses.length === 1}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>

          <Button onClick={addCourse} variant="outline" className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Course
          </Button>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-5xl font-bold text-primary">{calculateGpa()}</div>
              <div className="text-muted-foreground">Your GPA</div>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default GpaCalculator;
