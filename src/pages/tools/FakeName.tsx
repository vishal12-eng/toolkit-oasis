import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const FIRST_NAMES = ["James", "Mary", "John", "Patricia", "Robert", "Jennifer", "Michael", "Linda", "William", "Elizabeth", "David", "Barbara", "Richard", "Susan", "Joseph", "Jessica", "Thomas", "Sarah", "Charles", "Karen", "Emma", "Olivia", "Ava", "Isabella", "Sophia", "Mia", "Charlotte", "Amelia", "Harper", "Evelyn", "Liam", "Noah", "Oliver", "Elijah", "Lucas", "Mason", "Logan", "Alexander", "Ethan", "Jacob"];
const LAST_NAMES = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores"];
const DOMAINS = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "mail.com", "proton.me"];
const STREETS = ["Main St", "Oak Ave", "Maple Dr", "Cedar Ln", "Pine St", "Elm St", "Washington Ave", "Park Blvd", "Lake Dr", "Forest Rd"];
const CITIES = ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "Austin"];
const STATES = ["NY", "CA", "IL", "TX", "AZ", "PA", "FL", "OH", "GA", "NC"];

const FakeName = () => {
  const [identity, setIdentity] = useState<any>(null);

  const generate = () => {
    const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
    const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    const domain = DOMAINS[Math.floor(Math.random() * DOMAINS.length)];
    const street = STREETS[Math.floor(Math.random() * STREETS.length)];
    const city = CITIES[Math.floor(Math.random() * CITIES.length)];
    const state = STATES[Math.floor(Math.random() * STATES.length)];
    const zipCode = String(Math.floor(Math.random() * 90000) + 10000);
    const streetNum = Math.floor(Math.random() * 9999) + 1;
    const phone = `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    setIdentity({
      firstName,
      lastName,
      fullName: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${Math.floor(Math.random() * 99)}@${domain}`,
      phone,
      address: `${streetNum} ${street}`,
      city,
      state,
      zipCode,
      fullAddress: `${streetNum} ${street}, ${city}, ${state} ${zipCode}`,
      username: `${firstName.toLowerCase()}${lastName.toLowerCase()}${Math.floor(Math.random() * 999)}`,
      birthDate: new Date(1970 + Math.floor(Math.random() * 40), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toLocaleDateString(),
    });
  };

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard.writeText(value);
    toast.success(`${label} copied!`);
  };

  return (
    <>
      <Helmet>
        <title>Fake Name Generator - Generate Random Identities | ToolBox Pro</title>
        <meta name="description" content="Generate fake names, addresses, emails, and phone numbers for testing. Random identity generator." />
      </Helmet>
      <ToolLayout
        title="Fake Name Generator"
        description="Generate fake names for testing"
        category="Generators"
        categoryPath="/category/generators"
        keywords={["fake", "name", "test", "random"]}
      >
        <div className="space-y-6">
          <Button onClick={generate} size="lg" className="w-full">
            <RefreshCw className="w-5 h-5 mr-2" />
            Generate Random Identity
          </Button>

          {identity && (
            <div className="grid gap-3">
              {[
                { label: "Full Name", value: identity.fullName },
                { label: "Email", value: identity.email },
                { label: "Phone", value: identity.phone },
                { label: "Username", value: identity.username },
                { label: "Birth Date", value: identity.birthDate },
                { label: "Address", value: identity.fullAddress },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4 p-4 bg-secondary rounded-lg">
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="font-medium">{item.value}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleCopy(item.value, item.label)}>
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          <p className="text-sm text-muted-foreground text-center">
            This data is randomly generated and for testing purposes only.
          </p>
        </div>
      </ToolLayout>
    </>
  );
};

export default FakeName;
