import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { lazy, Suspense } from "react";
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
import UrlEncode from "./pages/tools/UrlEncode";
import UrlDecode from "./pages/tools/UrlDecode";
import HtmlEncode from "./pages/tools/HtmlEncode";
import HtmlDecode from "./pages/tools/HtmlDecode";
import CssMinifier from "./pages/tools/CssMinifier";
import JsMinifier from "./pages/tools/JsMinifier";
import RegexTester from "./pages/tools/RegexTester";
import HashGenerator from "./pages/tools/HashGenerator";
import JwtDecoder from "./pages/tools/JwtDecoder";
import UnixTimestamp from "./pages/tools/UnixTimestamp";
import JsonToXml from "./pages/tools/JsonToXml";
import JsonToCsv from "./pages/tools/JsonToCsv";
import CsvToJson from "./pages/tools/CsvToJson";
import MarkdownToHtml from "./pages/tools/MarkdownToHtml";
import CronParser from "./pages/tools/CronParser";

// Image Tools
import ColorPicker from "./pages/tools/ColorPicker";
import GradientGenerator from "./pages/tools/GradientGenerator";
import ColorPalette from "./pages/tools/ColorPalette";

// Generators
import PasswordGenerator from "./pages/tools/PasswordGenerator";
import QRGenerator from "./pages/tools/QRGenerator";
import UUIDGenerator from "./pages/tools/UUIDGenerator";
import DiceRoller from "./pages/tools/DiceRoller";
import FakeName from "./pages/tools/FakeName";
import RandomColor from "./pages/tools/RandomColor";

// SEO Tools
import MetaTagGenerator from "./pages/tools/MetaTagGenerator";
import RobotsTxtGenerator from "./pages/tools/RobotsTxtGenerator";
import KeywordDensity from "./pages/tools/KeywordDensity";
import OpenGraphGenerator from "./pages/tools/OpenGraphGenerator";

// Converters
import TemperatureConverter from "./pages/tools/TemperatureConverter";
import LengthConverter from "./pages/tools/LengthConverter";
import WeightConverter from "./pages/tools/WeightConverter";
import VolumeConverter from "./pages/tools/VolumeConverter";
import SpeedConverter from "./pages/tools/SpeedConverter";
import DataStorageConverter from "./pages/tools/DataStorageConverter";

// Math Tools
import PercentageCalculator from "./pages/tools/PercentageCalculator";
import AgeCalculator from "./pages/tools/AgeCalculator";
import BmiCalculator from "./pages/tools/BmiCalculator";
import TipCalculator from "./pages/tools/TipCalculator";
import DiscountCalculator from "./pages/tools/DiscountCalculator";
import RandomNumber from "./pages/tools/RandomNumber";
import NumberBaseConverter from "./pages/tools/NumberBaseConverter";

// Social Media Tools
import HashtagGenerator from "./pages/tools/HashtagGenerator";
import EmojiPicker from "./pages/tools/EmojiPicker";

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
            <Route path="/tools/url-encode" element={<UrlEncode />} />
            <Route path="/tools/url-decode" element={<UrlDecode />} />
            <Route path="/tools/html-encode" element={<HtmlEncode />} />
            <Route path="/tools/html-decode" element={<HtmlDecode />} />
            <Route path="/tools/css-minifier" element={<CssMinifier />} />
            <Route path="/tools/js-minifier" element={<JsMinifier />} />
            <Route path="/tools/regex-tester" element={<RegexTester />} />
            <Route path="/tools/hash-generator" element={<HashGenerator />} />
            <Route path="/tools/jwt-decoder" element={<JwtDecoder />} />
            <Route path="/tools/unix-timestamp" element={<UnixTimestamp />} />
            <Route path="/tools/json-to-xml" element={<JsonToXml />} />
            <Route path="/tools/json-to-csv" element={<JsonToCsv />} />
            <Route path="/tools/csv-to-json" element={<CsvToJson />} />
            <Route path="/tools/markdown-to-html" element={<MarkdownToHtml />} />
            <Route path="/tools/cron-parser" element={<CronParser />} />
            
            {/* Image Tools */}
            <Route path="/tools/color-picker" element={<ColorPicker />} />
            <Route path="/tools/gradient-generator" element={<GradientGenerator />} />
            <Route path="/tools/color-palette" element={<ColorPalette />} />
            
            {/* Generators */}
            <Route path="/tools/password-generator" element={<PasswordGenerator />} />
            <Route path="/tools/qr-generator" element={<QRGenerator />} />
            <Route path="/tools/uuid-generator" element={<UUIDGenerator />} />
            <Route path="/tools/dice-roller" element={<DiceRoller />} />
            <Route path="/tools/fake-name" element={<FakeName />} />
            <Route path="/tools/random-color" element={<RandomColor />} />
            
            {/* SEO Tools */}
            <Route path="/tools/meta-tag-generator" element={<MetaTagGenerator />} />
            <Route path="/tools/robots-txt-generator" element={<RobotsTxtGenerator />} />
            <Route path="/tools/keyword-density" element={<KeywordDensity />} />
            <Route path="/tools/open-graph-generator" element={<OpenGraphGenerator />} />
            
            {/* Converters */}
            <Route path="/tools/temperature-converter" element={<TemperatureConverter />} />
            <Route path="/tools/length-converter" element={<LengthConverter />} />
            <Route path="/tools/weight-converter" element={<WeightConverter />} />
            <Route path="/tools/volume-converter" element={<VolumeConverter />} />
            <Route path="/tools/speed-converter" element={<SpeedConverter />} />
            <Route path="/tools/data-storage" element={<DataStorageConverter />} />
            
            {/* Math Tools */}
            <Route path="/tools/percentage-calculator" element={<PercentageCalculator />} />
            <Route path="/tools/age-calculator" element={<AgeCalculator />} />
            <Route path="/tools/bmi-calculator" element={<BmiCalculator />} />
            <Route path="/tools/tip-calculator" element={<TipCalculator />} />
            <Route path="/tools/discount-calculator" element={<DiscountCalculator />} />
            <Route path="/tools/random-number" element={<RandomNumber />} />
            <Route path="/tools/number-base-converter" element={<NumberBaseConverter />} />
            
            {/* Social Media Tools */}
            <Route path="/tools/hashtag-generator" element={<HashtagGenerator />} />
            <Route path="/tools/emoji-picker" element={<EmojiPicker />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
