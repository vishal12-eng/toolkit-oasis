import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";

const namedColors: [string, string][] = [["AliceBlue","#F0F8FF"],["AntiqueWhite","#FAEBD7"],["Aqua","#00FFFF"],["Aquamarine","#7FFFD4"],["Azure","#F0FFFF"],["Beige","#F5F5DC"],["Bisque","#FFE4C4"],["Black","#000000"],["BlanchedAlmond","#FFEBCD"],["Blue","#0000FF"],["BlueViolet","#8A2BE2"],["Brown","#A52A2A"],["BurlyWood","#DEB887"],["CadetBlue","#5F9EA0"],["Chartreuse","#7FFF00"],["Chocolate","#D2691E"],["Coral","#FF7F50"],["CornflowerBlue","#6495ED"],["Cornsilk","#FFF8DC"],["Crimson","#DC143C"],["Cyan","#00FFFF"],["DarkBlue","#00008B"],["DarkCyan","#008B8B"],["DarkGoldenRod","#B8860B"],["DarkGray","#A9A9A9"],["DarkGreen","#006400"],["DarkKhaki","#BDB76B"],["DarkMagenta","#8B008B"],["DarkOliveGreen","#556B2F"],["DarkOrange","#FF8C00"],["DarkOrchid","#9932CC"],["DarkRed","#8B0000"],["DarkSalmon","#E9967A"],["DarkSeaGreen","#8FBC8F"],["DarkSlateBlue","#483D8B"],["DarkSlateGray","#2F4F4F"],["DarkTurquoise","#00CED1"],["DarkViolet","#9400D3"],["DeepPink","#FF1493"],["DeepSkyBlue","#00BFFF"],["DimGray","#696969"],["DodgerBlue","#1E90FF"],["FireBrick","#B22222"],["FloralWhite","#FFFAF0"],["ForestGreen","#228B22"],["Fuchsia","#FF00FF"],["Gainsboro","#DCDCDC"],["Gold","#FFD700"],["GoldenRod","#DAA520"],["Gray","#808080"],["Green","#008000"],["GreenYellow","#ADFF2F"],["HoneyDew","#F0FFF0"],["HotPink","#FF69B4"],["IndianRed","#CD5C5C"],["Indigo","#4B0082"],["Ivory","#FFFFF0"],["Khaki","#F0E68C"],["Lavender","#E6E6FA"],["LawnGreen","#7CFC00"],["LemonChiffon","#FFFACD"],["LightBlue","#ADD8E6"],["LightCoral","#F08080"],["LightCyan","#E0FFFF"],["LightGreen","#90EE90"],["LightGray","#D3D3D3"],["LightPink","#FFB6C1"],["LightSalmon","#FFA07A"],["LightSeaGreen","#20B2AA"],["LightSkyBlue","#87CEFA"],["LightSlateGray","#778899"],["LightSteelBlue","#B0C4DE"],["LightYellow","#FFFFE0"],["Lime","#00FF00"],["LimeGreen","#32CD32"],["Linen","#FAF0E6"],["Magenta","#FF00FF"],["Maroon","#800000"],["MediumAquaMarine","#66CDAA"],["MediumBlue","#0000CD"],["MediumOrchid","#BA55D3"],["MediumPurple","#9370DB"],["MediumSeaGreen","#3CB371"],["MediumSlateBlue","#7B68EE"],["MediumSpringGreen","#00FA9A"],["MediumTurquoise","#48D1CC"],["MediumVioletRed","#C71585"],["MidnightBlue","#191970"],["MintCream","#F5FFFA"],["MistyRose","#FFE4E1"],["Moccasin","#FFE4B5"],["Navy","#000080"],["OldLace","#FDF5E6"],["Olive","#808000"],["OliveDrab","#6B8E23"],["Orange","#FFA500"],["OrangeRed","#FF4500"],["Orchid","#DA70D6"],["PaleGoldenRod","#EEE8AA"],["PaleGreen","#98FB98"],["PaleTurquoise","#AFEEEE"],["PaleVioletRed","#DB7093"],["PapayaWhip","#FFEFD5"],["PeachPuff","#FFDAB9"],["Peru","#CD853F"],["Pink","#FFC0CB"],["Plum","#DDA0DD"],["PowderBlue","#B0E0E6"],["Purple","#800080"],["RebeccaPurple","#663399"],["Red","#FF0000"],["RosyBrown","#BC8F8F"],["RoyalBlue","#4169E1"],["SaddleBrown","#8B4513"],["Salmon","#FA8072"],["SandyBrown","#F4A460"],["SeaGreen","#2E8B57"],["SeaShell","#FFF5EE"],["Sienna","#A0522D"],["Silver","#C0C0C0"],["SkyBlue","#87CEEB"],["SlateBlue","#6A5ACD"],["SlateGray","#708090"],["Snow","#FFFAFA"],["SpringGreen","#00FF7F"],["SteelBlue","#4682B4"],["Tan","#D2B48C"],["Teal","#008080"],["Thistle","#D8BFD8"],["Tomato","#FF6347"],["Turquoise","#40E0D0"],["Violet","#EE82EE"],["Wheat","#F5DEB3"],["White","#FFFFFF"],["WhiteSmoke","#F5F5F5"],["Yellow","#FFFF00"],["YellowGreen","#9ACD32"]];

const ColorNameFinder = () => {
  const [search, setSearch] = useState("");
  const filtered = namedColors.filter(([name, hex]) => name.toLowerCase().includes(search.toLowerCase()) || hex.toLowerCase().includes(search.toLowerCase()));

  return (
    <ToolLayout title="Color Name Finder" description="Search CSS named colors and find their HEX values instantly" category="Image Tools" categoryPath="/category/image" keywords={["color name", "css colors", "named colors", "hex lookup"]} faqs={[
      { question: "How many CSS named colors are there?", answer: "CSS recognizes 147 named colors, ranging from common ones like 'Red', 'Blue', and 'Green' to more specific ones like 'RebeccaPurple', 'MediumSpringGreen', and 'PapayaWhip'." },
      { question: "Can I use color names in CSS?", answer: "Yes, all CSS named colors are valid in any CSS property that accepts colors. For example: color: DodgerBlue; or background-color: Coral; They're case-insensitive." },
      { question: "Are named colors good for production?", answer: "Named colors are readable and great for prototyping. For production, HEX or HSL values are preferred as they give you exact control over shades and are more consistent across design tools." },
      { question: "What is RebeccaPurple?", answer: "RebeccaPurple (#663399) was added to CSS in 2014 as a tribute to Rebecca Meyer, the daughter of web pioneer Eric Meyer, who passed away at age 6. It's the only color named after a person." },
      { question: "How do I search for a color?", answer: "Type a color name like 'blue' to find all blues, or enter a HEX code like '#FF' to find colors with that value. The search filters both name and hex values." }
    ]} howItWorks={[
      { step: 1, title: "Search or Browse", description: "Type a color name or HEX value to filter the complete list of 147 CSS named colors." },
      { step: 2, title: "Preview Colors", description: "See a visual swatch of each color alongside its name and HEX code for easy comparison." },
      { step: 3, title: "Use in Your Code", description: "Copy the color name or HEX value to use directly in your CSS, HTML, or design tools." }
    ]}>
      <div className="space-y-4">
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search color name or hex..." className="text-lg" />
        <p className="text-sm text-muted-foreground">{filtered.length} colors found</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[500px] overflow-y-auto pr-2">
          {filtered.map(([name, hex]) => (
            <button key={name} onClick={() => { navigator.clipboard.writeText(hex); }} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 border border-border/50 hover:border-primary/50 transition-all text-left group" title={`Click to copy ${hex}`}>
              <div className="w-8 h-8 rounded-md shrink-0 border border-border/30" style={{ backgroundColor: hex }} />
              <div className="min-w-0"><span className="text-xs font-medium block truncate">{name}</span><span className="text-xs text-muted-foreground font-mono">{hex}</span></div>
            </button>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
};

export default ColorNameFinder;
