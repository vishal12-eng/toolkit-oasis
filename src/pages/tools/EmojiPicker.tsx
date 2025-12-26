import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const EMOJI_DATA = {
  "Smileys": ["😀", "😃", "😄", "😁", "😅", "😂", "🤣", "😊", "😇", "🙂", "😉", "😌", "😍", "🥰", "😘", "😗", "😙", "😚", "😋", "😛", "😜", "🤪", "😝", "🤑", "🤗", "🤭", "🤫", "🤔", "🤐", "🤨"],
  "Gestures": ["👋", "🤚", "🖐", "✋", "🖖", "👌", "🤌", "🤏", "✌️", "🤞", "🤟", "🤘", "🤙", "👈", "👉", "👆", "🖕", "👇", "☝️", "👍", "👎", "✊", "👊", "🤛", "🤜", "👏", "🙌", "👐", "🤲", "🤝"],
  "Hearts": ["❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "🤍", "🤎", "💔", "❣️", "💕", "💞", "💓", "💗", "💖", "💘", "💝", "💟", "♥️", "💌", "💋", "😻", "🫶", "❤️‍🔥", "❤️‍🩹"],
  "Animals": ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼", "🐨", "🐯", "🦁", "🐮", "🐷", "🐸", "🐵", "🐔", "🐧", "🐦", "🐤", "🦆", "🦅", "🦉", "🦇", "🐺", "🐗", "🐴", "🦄", "🐝", "🐛", "🦋"],
  "Food": ["🍎", "🍐", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🫐", "🍈", "🍒", "🍑", "🥭", "🍍", "🥥", "🥝", "🍅", "🥑", "🍆", "🥒", "🌶", "🫑", "🥕", "🧄", "🧅", "🥔", "🍠", "🥐", "🍕", "🍔"],
  "Activities": ["⚽", "🏀", "🏈", "⚾", "🥎", "🎾", "🏐", "🏉", "🥏", "🎱", "🏓", "🏸", "🏒", "🏑", "🥍", "🏏", "🪃", "🥅", "⛳", "🪁", "🏹", "🎣", "🤿", "🥊", "🥋", "🎽", "🛹", "🛷", "⛸", "🥌"],
  "Travel": ["🚗", "🚕", "🚙", "🚌", "🚎", "🏎", "🚓", "🚑", "🚒", "🚐", "🛻", "🚚", "🚛", "🚜", "🏍", "🛵", "🚲", "🛴", "🚨", "✈️", "🚀", "🛸", "🚁", "⛵", "🚢", "⛽", "🚧", "🚦", "🗺", "🗿"],
  "Objects": ["⌚", "📱", "💻", "⌨️", "🖥", "🖨", "🖱", "🖲", "💾", "💿", "📀", "📼", "📷", "📹", "🎥", "📞", "☎️", "📺", "📻", "🎙", "🎚", "⏰", "⌛", "📡", "🔋", "🔌", "💡", "🔦", "🕯", "🧯"],
  "Symbols": ["❤️", "💯", "💢", "💥", "💫", "💦", "💨", "🕳", "💬", "👁‍🗨", "🗨", "🗯", "💭", "💤", "🔴", "🟠", "🟡", "🟢", "🔵", "🟣", "🟤", "⚫", "⚪", "🟥", "🟧", "🟨", "🟩", "🟦", "🟪", "⬛"],
};

const EmojiPicker = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Smileys");

  const filteredEmojis = useMemo(() => {
    if (!search) return EMOJI_DATA[selectedCategory as keyof typeof EMOJI_DATA] || [];
    const allEmojis = Object.values(EMOJI_DATA).flat();
    return allEmojis;
  }, [search, selectedCategory]);

  const handleCopy = (emoji: string) => {
    navigator.clipboard.writeText(emoji);
    toast.success(`${emoji} copied!`);
  };

  return (
    <>
      <Helmet>
        <title>Emoji Picker - Search and Copy Emojis | ToolBox Pro</title>
        <meta name="description" content="Search and copy emojis easily. Browse through categories or search for specific emojis." />
      </Helmet>
      <ToolLayout
        title="Emoji Picker"
        description="Search and copy emojis"
        category="Social Media Tools"
        categoryPath="/category/social"
        keywords={["emoji", "emoticon", "pick", "copy"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="search" className="mb-2 block">Search Emojis</Label>
            <Input
              id="search"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {Object.keys(EMOJI_DATA).map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-10 gap-2 p-4 bg-secondary rounded-lg max-h-[400px] overflow-y-auto">
            {filteredEmojis.map((emoji, index) => (
              <button
                key={index}
                onClick={() => handleCopy(emoji)}
                className="text-2xl p-2 hover:bg-background rounded-lg transition-colors"
                title="Click to copy"
              >
                {emoji}
              </button>
            ))}
          </div>

          <p className="text-sm text-muted-foreground text-center">
            Click any emoji to copy it to clipboard
          </p>
        </div>
      </ToolLayout>
    </>
  );
};

export default EmojiPicker;
