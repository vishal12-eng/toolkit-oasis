import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Users } from "lucide-react";

const TeamPicker = () => {
  const [names, setNames] = useState("Alice\nBob\nCharlie\nDiana\nEve\nFrank");
  const [numTeams, setNumTeams] = useState(2);
  const [teams, setTeams] = useState<string[][]>([]);

  const generate = () => {
    const list = names.split('\n').filter(n => n.trim());
    const shuffled = [...list].sort(() => Math.random() - 0.5);
    const result: string[][] = Array.from({ length: numTeams }, () => []);
    shuffled.forEach((name, i) => result[i % numTeams].push(name));
    setTeams(result);
  };

  return (
    <>
      <Helmet><title>Random Team Picker | Free Online Tools</title></Helmet>
      <ToolLayout title="Random Team Picker" description="Randomly divide people into teams" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div><Label>Enter names (one per line)</Label><Textarea value={names} onChange={e => setNames(e.target.value)} className="min-h-[150px]" /></div>
          <div className="flex gap-4 items-end">
            <div className="flex-1"><Label>Number of Teams</Label><Input type="number" min={2} max={20} value={numTeams} onChange={e => setNumTeams(+e.target.value)} /></div>
            <Button onClick={generate}><Users className="h-4 w-4 mr-2" />Generate Teams</Button>
          </div>
          {teams.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {teams.map((team, i) => (
                <Card key={i}><CardContent className="p-4">
                  <h3 className="font-semibold mb-2">Team {i + 1}</h3>
                  <ul className="space-y-1">{team.map((name, j) => <li key={j} className="bg-muted px-3 py-1 rounded">{name}</li>)}</ul>
                </CardContent></Card>
              ))}
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default TeamPicker;
