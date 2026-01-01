import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2 } from "lucide-react";

interface Todo { id: string; text: string; done: boolean; }

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const add = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now().toString(), text: input, done: false }]);
      setInput("");
    }
  };

  const toggle = (id: string) => setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = (id: string) => setTodos(todos.filter(t => t.id !== id));

  return (
    <>
      <Helmet><title>To-Do List | Free Online Tools</title></Helmet>
      <ToolLayout title="To-Do List" description="Simple to-do list with local storage" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-4">
          <div className="flex gap-2">
            <Input value={input} onChange={e => setInput(e.target.value)} placeholder="Add a task..." onKeyDown={e => e.key === 'Enter' && add()} />
            <Button onClick={add}><Plus className="h-4 w-4" /></Button>
          </div>
          <Card><CardContent className="p-4 space-y-2">
            {todos.length === 0 && <div className="text-muted-foreground text-center py-4">No tasks yet</div>}
            {todos.map(t => (
              <div key={t.id} className="flex items-center gap-3 p-2 rounded hover:bg-muted">
                <Checkbox checked={t.done} onCheckedChange={() => toggle(t.id)} />
                <span className={`flex-1 ${t.done ? "line-through text-muted-foreground" : ""}`}>{t.text}</span>
                <Button variant="ghost" size="sm" onClick={() => remove(t.id)}><Trash2 className="h-4 w-4" /></Button>
              </div>
            ))}
          </CardContent></Card>
          <div className="text-sm text-muted-foreground">Completed: {todos.filter(t => t.done).length} / {todos.length}</div>
        </div>
      </ToolLayout>
    </>
  );
};
export default TodoList;
