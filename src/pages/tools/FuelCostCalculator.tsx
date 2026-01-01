import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Fuel, DollarSign, MapPin } from "lucide-react";

const FuelCostCalculator = () => {
  const [distance, setDistance] = useState("");
  const [fuelEfficiency, setFuelEfficiency] = useState("");
  const [fuelPrice, setFuelPrice] = useState("");
  const [results, setResults] = useState<any>(null);

  const calculate = () => {
    const dist = parseFloat(distance);
    const mpg = parseFloat(fuelEfficiency);
    const price = parseFloat(fuelPrice);

    if (isNaN(dist) || isNaN(mpg) || isNaN(price) || mpg === 0) return;

    const gallonsNeeded = dist / mpg;
    const totalCost = gallonsNeeded * price;
    const costPerMile = price / mpg;

    setResults({
      gallonsNeeded: gallonsNeeded.toFixed(2),
      totalCost: totalCost.toFixed(2),
      costPerMile: costPerMile.toFixed(3)
    });
  };

  return (
    <>
      <Helmet>
        <title>Fuel Cost Calculator | ToolBox Pro</title>
        <meta name="description" content="Calculate fuel costs for your trip. Estimate gas expenses based on distance, fuel efficiency, and gas prices." />
      </Helmet>
      <ToolLayout
        title="Fuel Cost Calculator"
        description="Calculate fuel costs for your trip"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["fuel", "gas", "trip", "cost", "calculator"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="distance" className="mb-2 block flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Trip Distance (miles)
            </Label>
            <Input
              id="distance"
              type="number"
              placeholder="500"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="efficiency" className="mb-2 block flex items-center gap-2">
                <Car className="h-4 w-4" /> Fuel Efficiency (MPG)
              </Label>
              <Input
                id="efficiency"
                type="number"
                step="0.1"
                placeholder="30"
                value={fuelEfficiency}
                onChange={(e) => setFuelEfficiency(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="price" className="mb-2 block flex items-center gap-2">
                <Fuel className="h-4 w-4" /> Fuel Price (per gallon)
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                placeholder="3.50"
                value={fuelPrice}
                onChange={(e) => setFuelPrice(e.target.value)}
              />
            </div>
          </div>

          <Button onClick={calculate} className="w-full">Calculate Fuel Cost</Button>

          {results && (
            <div className="grid sm:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Fuel className="h-4 w-4" /> Fuel Needed
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{results.gallonsNeeded}</p>
                  <p className="text-xs text-muted-foreground">gallons</p>
                </CardContent>
              </Card>
              <Card className="border-primary">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <DollarSign className="h-4 w-4" /> Total Cost
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary">${results.totalCost}</p>
                  <p className="text-xs text-muted-foreground">for the trip</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Cost Per Mile</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">${results.costPerMile}</p>
                  <p className="text-xs text-muted-foreground">per mile</p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default FuelCostCalculator;
