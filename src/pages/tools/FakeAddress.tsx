import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const FakeAddress = () => {
  const [addresses, setAddresses] = useState<string[]>([]);
  const streets = ["Main St", "Oak Ave", "Maple Dr", "Cedar Ln", "Pine Rd", "Elm St", "Park Ave", "Lake Dr", "Hill Rd", "River Rd"];
  const cities = ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "Austin"];
  const states = ["NY", "CA", "IL", "TX", "AZ", "PA", "TX", "CA", "TX", "TX"];

  const generate = () => {
    setAddresses(Array.from({ length: 5 }, (_, i) => {
      const num = Math.floor(Math.random() * 9999) + 1;
      const street = streets[Math.floor(Math.random() * streets.length)];
      const city = cities[i % cities.length];
      const state = states[i % states.length];
      const zip = Math.floor(Math.random() * 90000) + 10000;
      return `${num} ${street}, ${city}, ${state} ${zip}`;
    }));
  };

  return (
    <>
      <Helmet><title>Fake Address Generator</title></Helmet>
      <ToolLayout title="Fake Address Generator" description="Generate fake addresses for testing" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate Addresses</Button>
          {addresses.length > 0 && (
            <Card><CardContent className="p-4 space-y-2">
              {addresses.map((addr, i) => (
                <div key={i} className="flex items-center justify-between bg-muted p-3 rounded cursor-pointer" onClick={() => { navigator.clipboard.writeText(addr); toast.success("Copied!"); }}>
                  <span>{addr}</span><Copy className="h-4 w-4" />
                </div>
              ))}
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default FakeAddress;
