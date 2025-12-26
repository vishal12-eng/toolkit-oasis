import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Category from "./pages/Category";
import Search from "./pages/Search";
import AllTools from "./pages/AllTools";

// Text Tools
import WordCounter from "./pages/tools/WordCounter";
import CaseConverter from "./pages/tools/CaseConverter";
import LoremIpsum from "./pages/tools/LoremIpsum";
import TextReverser from "./pages/tools/TextReverser";
import TextToSlug from "./pages/tools/TextToSlug";
import RemoveDuplicates from "./pages/tools/RemoveDuplicates";
import SortLines from "./pages/tools/SortLines";
import StripHtml from "./pages/tools/StripHtml";
import AddLineNumbers from "./pages/tools/AddLineNumbers";
import TextToBinary from "./pages/tools/TextToBinary";
import BinaryToText from "./pages/tools/BinaryToText";
import TextToHex from "./pages/tools/TextToHex";
import HexToText from "./pages/tools/HexToText";
import MorseEncoder from "./pages/tools/MorseEncoder";
import MorseDecoder from "./pages/tools/MorseDecoder";
import TextRepeat from "./pages/tools/TextRepeat";
import WordFrequency from "./pages/tools/WordFrequency";
import ExtractEmails from "./pages/tools/ExtractEmails";
import ExtractUrls from "./pages/tools/ExtractUrls";

// Developer Tools
import JsonFormatter from "./pages/tools/JsonFormatter";
import Base64Encode from "./pages/tools/Base64Encode";
import Base64Decode from "./pages/tools/Base64Decode";

// Image Tools
import ColorPicker from "./pages/tools/ColorPicker";

// Generators
import PasswordGenerator from "./pages/tools/PasswordGenerator";
import QRGenerator from "./pages/tools/QRGenerator";
import UUIDGenerator from "./pages/tools/UUIDGenerator";

// SEO Tools
import MetaTagGenerator from "./pages/tools/MetaTagGenerator";

// Converters
import TemperatureConverter from "./pages/tools/TemperatureConverter";

// Math Tools
import PercentageCalculator from "./pages/tools/PercentageCalculator";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/search" element={<Search />} />
            <Route path="/tools" element={<AllTools />} />
            <Route path="/category/:categoryId" element={<Category />} />
            
            {/* Text Tools */}
            <Route path="/tools/word-counter" element={<WordCounter />} />
            <Route path="/tools/case-converter" element={<CaseConverter />} />
            <Route path="/tools/lorem-ipsum" element={<LoremIpsum />} />
            <Route path="/tools/text-reverser" element={<TextReverser />} />
            <Route path="/tools/text-to-slug" element={<TextToSlug />} />
            <Route path="/tools/remove-duplicates" element={<RemoveDuplicates />} />
            <Route path="/tools/sort-lines" element={<SortLines />} />
            <Route path="/tools/strip-html" element={<StripHtml />} />
            <Route path="/tools/add-line-numbers" element={<AddLineNumbers />} />
            <Route path="/tools/text-to-binary" element={<TextToBinary />} />
            <Route path="/tools/binary-to-text" element={<BinaryToText />} />
            <Route path="/tools/text-to-hex" element={<TextToHex />} />
            <Route path="/tools/hex-to-text" element={<HexToText />} />
            <Route path="/tools/morse-encoder" element={<MorseEncoder />} />
            <Route path="/tools/morse-decoder" element={<MorseDecoder />} />
            <Route path="/tools/text-repeat" element={<TextRepeat />} />
            <Route path="/tools/word-frequency" element={<WordFrequency />} />
            <Route path="/tools/extract-emails" element={<ExtractEmails />} />
            <Route path="/tools/extract-urls" element={<ExtractUrls />} />
            
            {/* Developer Tools */}
            <Route path="/tools/json-formatter" element={<JsonFormatter />} />
            <Route path="/tools/base64-encode" element={<Base64Encode />} />
            <Route path="/tools/base64-decode" element={<Base64Decode />} />
            
            {/* Image Tools */}
            <Route path="/tools/color-picker" element={<ColorPicker />} />
            
            {/* Generators */}
            <Route path="/tools/password-generator" element={<PasswordGenerator />} />
            <Route path="/tools/qr-generator" element={<QRGenerator />} />
            <Route path="/tools/uuid-generator" element={<UUIDGenerator />} />
            
            {/* SEO Tools */}
            <Route path="/tools/meta-tag-generator" element={<MetaTagGenerator />} />
            
            {/* Converters */}
            <Route path="/tools/temperature-converter" element={<TemperatureConverter />} />
            
            {/* Math Tools */}
            <Route path="/tools/percentage-calculator" element={<PercentageCalculator />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
