import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Category from "./pages/Category";
import Categories from "./pages/Categories";
import Search from "./pages/Search";
import AllTools from "./pages/AllTools";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Sitemap from "./pages/Sitemap";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Auth from "./pages/Auth";
import Pricing from "./pages/Pricing";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import PaymentSuccess from "./pages/PaymentSuccess";
import FAQ from "./pages/FAQ";
import AdminAds from "./pages/AdminAds";

// PDF Tools
import PdfToImage from "./pages/tools/PdfToImage";
import MergePdf from "./pages/tools/MergePdf";
import CompressPdf from "./pages/tools/CompressPdf";
import SplitPdf from "./pages/tools/SplitPdf";
import RotatePdf from "./pages/tools/RotatePdf";
import PdfToWord from "./pages/tools/PdfToWord";
import WordToPdf from "./pages/tools/WordToPdf";
import ProtectPdf from "./pages/tools/ProtectPdf";
import UnlockPdf from "./pages/tools/UnlockPdf";

// AI Tools
import AiTextGenerator from "./pages/tools/AiTextGenerator";
import AiImageEnhancer from "./pages/tools/AiImageEnhancer";
import AiSmartCrop from "./pages/tools/AiSmartCrop";
import AiLogoMaker from "./pages/tools/AiLogoMaker";
import AiResumeBuilder from "./pages/tools/AiResumeBuilder";
import AiCodeExplainer from "./pages/tools/AiCodeExplainer";
import AiGrammarChecker from "./pages/tools/AiGrammarChecker";
import AiParaphraser from "./pages/tools/AiParaphraser";
import AiSummarizer from "./pages/tools/AiSummarizer";
import AiTranslator from "./pages/tools/AiTranslator";
import AiEmailWriter from "./pages/tools/AiEmailWriter";
import AiStoryWriter from "./pages/tools/AiStoryWriter";
import AiHashtagGenerator from "./pages/tools/AiHashtagGenerator";
import AiProductDescription from "./pages/tools/AiProductDescription";
import AiBlogWriter from "./pages/tools/AiBlogWriter";
import AiCaptionGenerator from "./pages/tools/AiCaptionGenerator";
import AiHeadlineGenerator from "./pages/tools/AiHeadlineGenerator";
import AiSlogan from "./pages/tools/AiSlogan";
import AiMetaDescription from "./pages/tools/AiMetaDescription";
import AiTweetWriter from "./pages/tools/AiTweetWriter";
import AiAdCopy from "./pages/tools/AiAdCopy";
import AiBusinessName from "./pages/tools/AiBusinessName";
import AiReviewWriter from "./pages/tools/AiReviewWriter";
import AiVideoScript from "./pages/tools/AiVideoScript";
import AiLinkedinPost from "./pages/tools/AiLinkedinPost";
import AiQuestionAnswer from "./pages/tools/AiQuestionAnswer";
import AiDomainGenerator from "./pages/tools/AiDomainGenerator";
import AiOutlineGenerator from "./pages/tools/AiOutlineGenerator";
import AiBookSummary from "./pages/tools/AiBookSummary";
import AiPlagiarismChecker from "./pages/tools/AiPlagiarismChecker";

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
import CharacterCounter from "./pages/tools/CharacterCounter";
import TextDiff from "./pages/tools/TextDiff";
import PigLatin from "./pages/tools/PigLatin";
import FancyText from "./pages/tools/FancyText";
import InvisibleText from "./pages/tools/InvisibleText";
import TextStats from "./pages/tools/TextStats";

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
import CssBeautifier from "./pages/tools/CssBeautifier";
import JsBeautifier from "./pages/tools/JsBeautifier";
import HtmlMinifier from "./pages/tools/HtmlMinifier";
import HtmlBeautifier from "./pages/tools/HtmlBeautifier";
import XmlToJson from "./pages/tools/XmlToJson";
import HtmlToMarkdown from "./pages/tools/HtmlToMarkdown";
import SqlFormatter from "./pages/tools/SqlFormatter";
import StringEscape from "./pages/tools/StringEscape";
import UrlParser from "./pages/tools/UrlParser";
import JsonValidator from "./pages/tools/JsonValidator";
import XmlFormatter from "./pages/tools/XmlFormatter";
import XmlValidator from "./pages/tools/XmlValidator";
import IpLookup from "./pages/tools/IpLookup";
import HttpStatusCodes from "./pages/tools/HttpStatusCodes";
import JsonToYaml from "./pages/tools/JsonToYaml";
import YamlToJson from "./pages/tools/YamlToJson";
import BarcodeGenerator from "./pages/tools/BarcodeGenerator";

// Image Tools
import ColorPicker from "./pages/tools/ColorPicker";
import GradientGenerator from "./pages/tools/GradientGenerator";
import ColorPalette from "./pages/tools/ColorPalette";
import ImageToBase64 from "./pages/tools/ImageToBase64";
import ColorContrast from "./pages/tools/ColorContrast";
import HexToRgb from "./pages/tools/HexToRgb";
import RgbToHex from "./pages/tools/RgbToHex";
import HslConverter from "./pages/tools/HslConverter";
import PlaceholderImage from "./pages/tools/PlaceholderImage";
import ColorShades from "./pages/tools/ColorShades";
import PngToJpg from "./pages/tools/PngToJpg";
import JpgToPng from "./pages/tools/JpgToPng";
import ImageResizer from "./pages/tools/ImageResizer";
import ImageCropper from "./pages/tools/ImageCropper";
import ImageRotator from "./pages/tools/ImageRotator";
import ImageFlipper from "./pages/tools/ImageFlipper";
import ImageCompressor from "./pages/tools/ImageCompressor";
import SvgToCss from "./pages/tools/SvgToCss";
import FaviconGenerator from "./pages/tools/FaviconGenerator";
import WatermarkRemover from "./pages/tools/WatermarkRemover";
import BackgroundRemover from "./pages/tools/BackgroundRemover";
import ImageColorizer from "./pages/tools/ImageColorizer";

// Generators
import PasswordGenerator from "./pages/tools/PasswordGenerator";
import QRGenerator from "./pages/tools/QRGenerator";
import UUIDGenerator from "./pages/tools/UUIDGenerator";
import DiceRoller from "./pages/tools/DiceRoller";
import FakeName from "./pages/tools/FakeName";
import RandomColor from "./pages/tools/RandomColor";
import RandomString from "./pages/tools/RandomString";
import RandomWord from "./pages/tools/RandomWord";
import RandomDate from "./pages/tools/RandomDate";
import ApiKeyGenerator from "./pages/tools/ApiKeyGenerator";
import FakeEmail from "./pages/tools/FakeEmail";
import FakePhone from "./pages/tools/FakePhone";
import FakeAddress from "./pages/tools/FakeAddress";
import CreditCardGenerator from "./pages/tools/CreditCardGenerator";
import LicenseKeyGenerator from "./pages/tools/LicenseKeyGenerator";
import HtpasswdGenerator from "./pages/tools/HtpasswdGenerator";
import SlugGenerator from "./pages/tools/SlugGenerator";
import RandomEmoji from "./pages/tools/RandomEmoji";
import RandomSentence from "./pages/tools/RandomSentence";
import RandomParagraph from "./pages/tools/RandomParagraph";
import RandomTime from "./pages/tools/RandomTime";
import PlaceholderText from "./pages/tools/PlaceholderText";
import FlipCoin from "./pages/tools/FlipCoin";
import SpinWheel from "./pages/tools/SpinWheel";
import TeamPicker from "./pages/tools/TeamPicker";
import ShuffleList from "./pages/tools/ShuffleList";
import PickRandom from "./pages/tools/PickRandom";
import LotteryNumbers from "./pages/tools/LotteryNumbers";

// SEO Tools
import MetaTagGenerator from "./pages/tools/MetaTagGenerator";
import RobotsTxtGenerator from "./pages/tools/RobotsTxtGenerator";
import KeywordDensity from "./pages/tools/KeywordDensity";
import OpenGraphGenerator from "./pages/tools/OpenGraphGenerator";
import SitemapGenerator from "./pages/tools/SitemapGenerator";
import TwitterCardGenerator from "./pages/tools/TwitterCardGenerator";
import SchemaGenerator from "./pages/tools/SchemaGenerator";
import PageTitleChecker from "./pages/tools/PageTitleChecker";
import MetaDescriptionChecker from "./pages/tools/MetaDescriptionChecker";
import CanonicalTagGenerator from "./pages/tools/CanonicalTagGenerator";
import HreflangGenerator from "./pages/tools/HreflangGenerator";
import HtaccessRedirect from "./pages/tools/HtaccessRedirect";
import SerpPreview from "./pages/tools/SerpPreview";
import HeadingChecker from "./pages/tools/HeadingChecker";
import ReadabilityChecker from "./pages/tools/ReadabilityChecker";
import AltTagChecker from "./pages/tools/AltTagChecker";
import DomainAgeCalculator from "./pages/tools/DomainAgeCalculator";
import PageSpeedLink from "./pages/tools/PageSpeedLink";
import GoogleIndexChecker from "./pages/tools/GoogleIndexChecker";
import MobileFriendlyTest from "./pages/tools/MobileFriendlyTest";
import SeoContentAnalyzer from "./pages/tools/SeoContentAnalyzer";
import KeywordExtractor from "./pages/tools/KeywordExtractor";
import AnchorTextAnalyzer from "./pages/tools/AnchorTextAnalyzer";
import BacklinkChecker from "./pages/tools/BacklinkChecker";

// Converters
import TemperatureConverter from "./pages/tools/TemperatureConverter";
import LengthConverter from "./pages/tools/LengthConverter";
import WeightConverter from "./pages/tools/WeightConverter";
import VolumeConverter from "./pages/tools/VolumeConverter";
import SpeedConverter from "./pages/tools/SpeedConverter";
import DataStorageConverter from "./pages/tools/DataStorageConverter";
import AreaConverter from "./pages/tools/AreaConverter";
import TimeConverter from "./pages/tools/TimeConverter";
import PressureConverter from "./pages/tools/PressureConverter";
import EnergyConverter from "./pages/tools/EnergyConverter";
import AngleConverter from "./pages/tools/AngleConverter";
import FrequencyConverter from "./pages/tools/FrequencyConverter";
import FuelEconomyConverter from "./pages/tools/FuelEconomyConverter";
import PowerConverter from "./pages/tools/PowerConverter";
import ForceConverter from "./pages/tools/ForceConverter";
import DensityConverter from "./pages/tools/DensityConverter";
import TorqueConverter from "./pages/tools/TorqueConverter";
import NumberToWords from "./pages/tools/NumberToWords";
import RomanNumeral from "./pages/tools/RomanNumeral";
import TimezoneConverter from "./pages/tools/TimezoneConverter";
import ColorConverter from "./pages/tools/ColorConverter";
import CurrencyConverter from "./pages/tools/CurrencyConverter";
import WordsToNumber from "./pages/tools/WordsToNumber";
import CookingConverter from "./pages/tools/CookingConverter";
import ShoeSize from "./pages/tools/ShoeSize";
import ClothingSize from "./pages/tools/ClothingSize";
import PaperSize from "./pages/tools/PaperSize";
import AspectRatioCalculator from "./pages/tools/AspectRatioCalculator";
import ResolutionConverter from "./pages/tools/ResolutionConverter";
import DateConverter from "./pages/tools/DateConverter";

// Math Tools
import PercentageCalculator from "./pages/tools/PercentageCalculator";
import AgeCalculator from "./pages/tools/AgeCalculator";
import BmiCalculator from "./pages/tools/BmiCalculator";
import TipCalculator from "./pages/tools/TipCalculator";
import DiscountCalculator from "./pages/tools/DiscountCalculator";
import RandomNumber from "./pages/tools/RandomNumber";
import NumberBaseConverter from "./pages/tools/NumberBaseConverter";
import LoanCalculator from "./pages/tools/LoanCalculator";
import CompoundInterest from "./pages/tools/CompoundInterest";
import SalaryCalculator from "./pages/tools/SalaryCalculator";
import GpaCalculator from "./pages/tools/GpaCalculator";
import ScientificCalculator from "./pages/tools/ScientificCalculator";
import FractionCalculator from "./pages/tools/FractionCalculator";
import RatioCalculator from "./pages/tools/RatioCalculator";
import FactorialCalculator from "./pages/tools/FactorialCalculator";
import PrimeChecker from "./pages/tools/PrimeChecker";
import LcmCalculator from "./pages/tools/LcmCalculator";
import GcdCalculator from "./pages/tools/GcdCalculator";
import AverageCalculator from "./pages/tools/AverageCalculator";
import SquareRootCalculator from "./pages/tools/SquareRootCalculator";
import PythagoreanCalculator from "./pages/tools/PythagoreanCalculator";
import CircleCalculator from "./pages/tools/CircleCalculator";
import TriangleCalculator from "./pages/tools/TriangleCalculator";
import PowerCalculator from "./pages/tools/PowerCalculator";
import LogCalculator from "./pages/tools/LogCalculator";
import SalaryToHourly from "./pages/tools/SalaryToHourly";
import MortgageCalculator from "./pages/tools/MortgageCalculator";
import RetirementCalculator from "./pages/tools/RetirementCalculator";
import InvestmentCalculator from "./pages/tools/InvestmentCalculator";
import TaxCalculator from "./pages/tools/TaxCalculator";
import VatCalculator from "./pages/tools/VatCalculator";
import MarginCalculator from "./pages/tools/MarginCalculator";
import InflationCalculator from "./pages/tools/InflationCalculator";
import UnitPriceCalculator from "./pages/tools/UnitPriceCalculator";
import FuelCostCalculator from "./pages/tools/FuelCostCalculator";

// Social Media Tools
import HashtagGenerator from "./pages/tools/HashtagGenerator";
import EmojiPicker from "./pages/tools/EmojiPicker";
import CaptionCase from "./pages/tools/CaptionCase";
import ThreadFormatter from "./pages/tools/ThreadFormatter";
import TwitterCounter from "./pages/tools/TwitterCounter";
import InstagramFonts from "./pages/tools/InstagramFonts";
import SocialShareLinks from "./pages/tools/SocialShareLinks";
import DiscordTimestamp from "./pages/tools/DiscordTimestamp";
import LinkedInPostFormatter from "./pages/tools/LinkedInPostFormatter";
import TwitterIntent from "./pages/tools/TwitterIntent";
import RedditPostFormatter from "./pages/tools/RedditPostFormatter";
import TikTokCaption from "./pages/tools/TikTokCaption";
import BioGenerator from "./pages/tools/BioGenerator";
import SocialImageSizes from "./pages/tools/SocialImageSizes";
import EngagementRate from "./pages/tools/EngagementRate";
import UsernameGenerator from "./pages/tools/UsernameGenerator";
import YouTubeThumbnail from "./pages/tools/YouTubeThumbnail";
import FollowerGrowth from "./pages/tools/FollowerGrowth";
import PostScheduler from "./pages/tools/PostScheduler";
import FacebookDebuggerLink from "./pages/tools/FacebookDebuggerLink";

// Utilities
import CountdownTimer from "./pages/tools/CountdownTimer";
import Stopwatch from "./pages/tools/Stopwatch";
import WorldClock from "./pages/tools/WorldClock";
import AlarmClock from "./pages/tools/AlarmClock";
import PomodoroTimer from "./pages/tools/PomodoroTimer";
import DateDifference from "./pages/tools/DateDifference";
import WeekNumber from "./pages/tools/WeekNumber";
import LeapYearChecker from "./pages/tools/LeapYearChecker";
import BusinessDays from "./pages/tools/BusinessDays";
import NotepadOnline from "./pages/tools/NotepadOnline";
import TodoList from "./pages/tools/TodoList";
import PasswordStrength from "./pages/tools/PasswordStrength";
import EmailValidator from "./pages/tools/EmailValidator";
import PhoneFormatter from "./pages/tools/PhoneFormatter";
import CreditCardValidator from "./pages/tools/CreditCardValidator";

// New Tools
import SavingsGoalCalculator from "./pages/tools/SavingsGoalCalculator";
import BillSplitter from "./pages/tools/BillSplitter";
import RandomQuote from "./pages/tools/RandomQuote";
import ColorBlindnessSimulator from "./pages/tools/ColorBlindnessSimulator";
import TextEncryption from "./pages/tools/TextEncryption";
import ProfitMarginCalc from "./pages/tools/ProfitMarginCalc";
import TextCaseStats from "./pages/tools/TextCaseStats";
import HtmlEntityRef from "./pages/tools/HtmlEntityRef";
import ColorExtractor from "./pages/tools/ColorExtractor";
import CurrencyHistory from "./pages/tools/CurrencyHistory";
import FocusTimer from "./pages/tools/FocusTimer";
import LoremPicsumImage from "./pages/tools/LoremPicsumImage";
import AITools from "./pages/AITools";

// New Tools Phase 3
import DateFormatter from "./pages/tools/DateFormatter";
import BmrCalculator from "./pages/tools/BmrCalculator";
import JsonDiff from "./pages/tools/JsonDiff";
import ReadingTimeCalculator from "./pages/tools/ReadingTimeCalculator";
import ColorMixer from "./pages/tools/ColorMixer";

// New Tools Phase 4
import ColorWheelGenerator from "./pages/tools/ColorWheelGenerator";
import TypingSpeedTest from "./pages/tools/TypingSpeedTest";
import IpSubnetCalculator from "./pages/tools/IpSubnetCalculator";
import CssBoxShadow from "./pages/tools/CssBoxShadow";
import ScreenshotMockup from "./pages/tools/ScreenshotMockup";
import TextToSpeech from "./pages/tools/TextToSpeech";

// New Tools Phase 5
import EmojiFrequency from "./pages/tools/EmojiFrequency";
import WhitespaceCleaner from "./pages/tools/WhitespaceCleaner";
import MarkdownTableGenerator from "./pages/tools/MarkdownTableGenerator";
import RegexCheatsheet from "./pages/tools/RegexCheatsheet";
import QrCodeReader from "./pages/tools/QrCodeReader";

// New Tools Phase 6
import CharLimitTruncator from "./pages/tools/CharLimitTruncator";
import DueDateCalculator from "./pages/tools/DueDateCalculator";
import HexColorBlender from "./pages/tools/HexColorBlender";
import JsonPathFinder from "./pages/tools/JsonPathFinder";
import WebsiteCarbonEstimator from "./pages/tools/WebsiteCarbonEstimator";

// New Tools Phase 7
import TextWrapper from "./pages/tools/TextWrapper";
import TextUnwrapper from "./pages/tools/TextUnwrapper";
import NatoAlphabet from "./pages/tools/NatoAlphabet";
import TextToAscii from "./pages/tools/TextToAscii";
import NumberFormatter from "./pages/tools/NumberFormatter";
import ByteCounter from "./pages/tools/ByteCounter";
import StringLength from "./pages/tools/StringLength";
import EpochConverter from "./pages/tools/EpochConverter";
import UserAgentParser from "./pages/tools/UserAgentParser";
import CrontabGenerator from "./pages/tools/CrontabGenerator";
import HtmlPreview from "./pages/tools/HtmlPreview";
import JsonMinifier from "./pages/tools/JsonMinifier";
import CsvViewer from "./pages/tools/CsvViewer";
import HeightConverter from "./pages/tools/HeightConverter";
import BirthdayCountdown from "./pages/tools/BirthdayCountdown";
import SleepCalculator from "./pages/tools/SleepCalculator";
import WaterIntake from "./pages/tools/WaterIntake";
import CalorieCounter from "./pages/tools/CalorieCounter";
import GradeCalculator from "./pages/tools/GradeCalculator";
import PaycheckCalculator from "./pages/tools/PaycheckCalculator";
import UrlShortener from "./pages/tools/UrlShortener";
import MetricImperial from "./pages/tools/MetricImperial";

// New Tools Phase 8
import IbanValidator from "./pages/tools/IbanValidator";
import ElectricityCalculator from "./pages/tools/ElectricityCalculator";
import CarbonFootprint from "./pages/tools/CarbonFootprint";
import ScreenResolutionTest from "./pages/tools/ScreenResolutionTest";
import TimestampGenerator from "./pages/tools/TimestampGenerator";
import JsonSchemaGenerator from "./pages/tools/JsonSchemaGenerator";
import CssGradientText from "./pages/tools/CssGradientText";
import ColorNameFinder from "./pages/tools/ColorNameFinder";
import UrlValidator from "./pages/tools/UrlValidator";
import MarkupCalculator from "./pages/tools/MarkupCalculator";
import TextSorter from "./pages/tools/TextSorter";
import FindReplace from "./pages/tools/FindReplace";
import HmacGenerator from "./pages/tools/HmacGenerator";
import LoveCalculator from "./pages/tools/LoveCalculator";
import CsvToTable from "./pages/tools/CsvToTable";
import BodyFatCalculator from "./pages/tools/BodyFatCalculator";
import HtmlTableGenerator from "./pages/tools/HtmlTableGenerator";
import ColorOpacity from "./pages/tools/ColorOpacity";
import EnvGenerator from "./pages/tools/EnvGenerator";
import MacroCalculator from "./pages/tools/MacroCalculator";
import TailwindConverter from "./pages/tools/TailwindConverter";
import LoremIpsumParagraph from "./pages/tools/LoremIpsumParagraph";
const queryClient = new QueryClient();
function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AuthProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <Routes>
                <Route path="/auth" element={<Auth />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/payment-success" element={<PaymentSuccess />} />
                <Route path="/" element={<Index />} />
            <Route path="/search" element={<Search />} />
            <Route path="/tools" element={<AllTools />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/category/:categoryId" element={<Category />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/sitemap" element={<Sitemap />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/admin/ads" element={<AdminAds />} />
            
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
            <Route path="/tools/character-counter" element={<CharacterCounter />} />
            <Route path="/tools/text-diff" element={<TextDiff />} />
            <Route path="/tools/pig-latin" element={<PigLatin />} />
            <Route path="/tools/fancy-text" element={<FancyText />} />
            <Route path="/tools/invisible-text" element={<InvisibleText />} />
            <Route path="/tools/text-stats" element={<TextStats />} />
            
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
            <Route path="/tools/css-beautifier" element={<CssBeautifier />} />
            <Route path="/tools/js-beautifier" element={<JsBeautifier />} />
            <Route path="/tools/html-minifier" element={<HtmlMinifier />} />
            <Route path="/tools/html-beautifier" element={<HtmlBeautifier />} />
            <Route path="/tools/xml-to-json" element={<XmlToJson />} />
            <Route path="/tools/html-to-markdown" element={<HtmlToMarkdown />} />
            <Route path="/tools/sql-formatter" element={<SqlFormatter />} />
            <Route path="/tools/string-escape" element={<StringEscape />} />
            <Route path="/tools/url-parser" element={<UrlParser />} />
            <Route path="/tools/json-validator" element={<JsonValidator />} />
            <Route path="/tools/xml-formatter" element={<XmlFormatter />} />
            <Route path="/tools/xml-validator" element={<XmlValidator />} />
            <Route path="/tools/ip-lookup" element={<IpLookup />} />
            <Route path="/tools/http-status-codes" element={<HttpStatusCodes />} />
            <Route path="/tools/json-to-yaml" element={<JsonToYaml />} />
            <Route path="/tools/yaml-to-json" element={<YamlToJson />} />
            <Route path="/tools/barcode-generator" element={<BarcodeGenerator />} />
            
            {/* Image Tools */}
            <Route path="/tools/color-picker" element={<ColorPicker />} />
            <Route path="/tools/gradient-generator" element={<GradientGenerator />} />
            <Route path="/tools/color-palette" element={<ColorPalette />} />
            <Route path="/tools/image-to-base64" element={<ImageToBase64 />} />
            <Route path="/tools/color-contrast" element={<ColorContrast />} />
            <Route path="/tools/hex-to-rgb" element={<HexToRgb />} />
            <Route path="/tools/rgb-to-hex" element={<RgbToHex />} />
            <Route path="/tools/hsl-converter" element={<HslConverter />} />
            <Route path="/tools/placeholder-image" element={<PlaceholderImage />} />
            <Route path="/tools/color-shades" element={<ColorShades />} />
            <Route path="/tools/png-to-jpg" element={<PngToJpg />} />
            <Route path="/tools/jpg-to-png" element={<JpgToPng />} />
            <Route path="/tools/image-resizer" element={<ImageResizer />} />
            <Route path="/tools/image-cropper" element={<ImageCropper />} />
            <Route path="/tools/image-rotator" element={<ImageRotator />} />
            <Route path="/tools/image-flipper" element={<ImageFlipper />} />
            <Route path="/tools/image-compressor" element={<ImageCompressor />} />
            <Route path="/tools/svg-to-css" element={<SvgToCss />} />
            <Route path="/tools/favicon-generator" element={<FaviconGenerator />} />
            <Route path="/tools/watermark-remover" element={<WatermarkRemover />} />
            <Route path="/tools/background-remover" element={<BackgroundRemover />} />
            <Route path="/tools/image-colorizer" element={<ImageColorizer />} />
            
            {/* Generators */}
            <Route path="/tools/password-generator" element={<PasswordGenerator />} />
            <Route path="/tools/qr-generator" element={<QRGenerator />} />
            <Route path="/tools/uuid-generator" element={<UUIDGenerator />} />
            <Route path="/tools/dice-roller" element={<DiceRoller />} />
            <Route path="/tools/fake-name" element={<FakeName />} />
            <Route path="/tools/random-color" element={<RandomColor />} />
            <Route path="/tools/random-string" element={<RandomString />} />
            <Route path="/tools/random-word" element={<RandomWord />} />
            <Route path="/tools/random-date" element={<RandomDate />} />
            <Route path="/tools/api-key-generator" element={<ApiKeyGenerator />} />
            <Route path="/tools/fake-email" element={<FakeEmail />} />
            <Route path="/tools/fake-phone" element={<FakePhone />} />
            <Route path="/tools/fake-address" element={<FakeAddress />} />
            <Route path="/tools/credit-card-generator" element={<CreditCardGenerator />} />
            <Route path="/tools/license-key" element={<LicenseKeyGenerator />} />
            <Route path="/tools/htpasswd-generator" element={<HtpasswdGenerator />} />
            <Route path="/tools/slug-generator" element={<SlugGenerator />} />
            <Route path="/tools/random-emoji" element={<RandomEmoji />} />
            <Route path="/tools/random-sentence" element={<RandomSentence />} />
            <Route path="/tools/random-paragraph" element={<RandomParagraph />} />
            <Route path="/tools/random-time" element={<RandomTime />} />
            <Route path="/tools/placeholder-text" element={<PlaceholderText />} />
            <Route path="/tools/flip-coin" element={<FlipCoin />} />
            <Route path="/tools/spin-wheel" element={<SpinWheel />} />
            <Route path="/tools/team-picker" element={<TeamPicker />} />
            <Route path="/tools/shuffle-list" element={<ShuffleList />} />
            <Route path="/tools/pick-random" element={<PickRandom />} />
            <Route path="/tools/lottery-numbers" element={<LotteryNumbers />} />
            
            {/* SEO Tools */}
            <Route path="/tools/meta-tag-generator" element={<MetaTagGenerator />} />
            <Route path="/tools/robots-txt-generator" element={<RobotsTxtGenerator />} />
            <Route path="/tools/keyword-density" element={<KeywordDensity />} />
            <Route path="/tools/open-graph-generator" element={<OpenGraphGenerator />} />
            <Route path="/tools/sitemap-generator" element={<SitemapGenerator />} />
            <Route path="/tools/twitter-card-generator" element={<TwitterCardGenerator />} />
            <Route path="/tools/schema-generator" element={<SchemaGenerator />} />
            <Route path="/tools/page-title-checker" element={<PageTitleChecker />} />
            <Route path="/tools/meta-description-checker" element={<MetaDescriptionChecker />} />
            <Route path="/tools/canonical-tag-generator" element={<CanonicalTagGenerator />} />
            <Route path="/tools/hreflang-generator" element={<HreflangGenerator />} />
            <Route path="/tools/htaccess-redirect" element={<HtaccessRedirect />} />
            <Route path="/tools/serp-preview" element={<SerpPreview />} />
            <Route path="/tools/heading-checker" element={<HeadingChecker />} />
            <Route path="/tools/readability-checker" element={<ReadabilityChecker />} />
            <Route path="/tools/alt-tag-checker" element={<AltTagChecker />} />
            <Route path="/tools/domain-age-calculator" element={<DomainAgeCalculator />} />
            <Route path="/tools/page-speed-link" element={<PageSpeedLink />} />
            <Route path="/tools/google-index-checker" element={<GoogleIndexChecker />} />
            <Route path="/tools/mobile-friendly-test" element={<MobileFriendlyTest />} />
            <Route path="/tools/seo-content-analyzer" element={<SeoContentAnalyzer />} />
            <Route path="/tools/keyword-extractor" element={<KeywordExtractor />} />
            <Route path="/tools/anchor-text-analyzer" element={<AnchorTextAnalyzer />} />
            <Route path="/tools/backlink-checker" element={<BacklinkChecker />} />
            
            {/* New AI Tools */}
            <Route path="/tools/ai-blog-writer" element={<AiBlogWriter />} />
            <Route path="/tools/ai-caption-generator" element={<AiCaptionGenerator />} />
            <Route path="/tools/ai-headline-generator" element={<AiHeadlineGenerator />} />
            <Route path="/tools/ai-slogan-generator" element={<AiSlogan />} />
            <Route path="/tools/ai-meta-description" element={<AiMetaDescription />} />
            <Route path="/tools/ai-tweet-writer" element={<AiTweetWriter />} />
            <Route path="/tools/ai-ad-copy" element={<AiAdCopy />} />
            <Route path="/tools/ai-business-name" element={<AiBusinessName />} />
            <Route path="/tools/ai-review-writer" element={<AiReviewWriter />} />
            <Route path="/tools/ai-video-script" element={<AiVideoScript />} />
            <Route path="/tools/ai-linkedin-post" element={<AiLinkedinPost />} />
            <Route path="/tools/ai-question-answer" element={<AiQuestionAnswer />} />
            <Route path="/tools/ai-domain-generator" element={<AiDomainGenerator />} />
            <Route path="/tools/ai-outline-generator" element={<AiOutlineGenerator />} />
            <Route path="/tools/ai-book-summary" element={<AiBookSummary />} />
            <Route path="/tools/ai-plagiarism-checker" element={<AiPlagiarismChecker />} />
            {/* Converters */}
            <Route path="/tools/temperature-converter" element={<TemperatureConverter />} />
            <Route path="/tools/length-converter" element={<LengthConverter />} />
            <Route path="/tools/weight-converter" element={<WeightConverter />} />
            <Route path="/tools/volume-converter" element={<VolumeConverter />} />
            <Route path="/tools/speed-converter" element={<SpeedConverter />} />
            <Route path="/tools/data-storage" element={<DataStorageConverter />} />
            <Route path="/tools/area-converter" element={<AreaConverter />} />
            <Route path="/tools/time-converter" element={<TimeConverter />} />
            <Route path="/tools/pressure-converter" element={<PressureConverter />} />
            <Route path="/tools/energy-converter" element={<EnergyConverter />} />
            <Route path="/tools/angle-converter" element={<AngleConverter />} />
            <Route path="/tools/frequency-converter" element={<FrequencyConverter />} />
            <Route path="/tools/fuel-economy" element={<FuelEconomyConverter />} />
            <Route path="/tools/power-converter" element={<PowerConverter />} />
            <Route path="/tools/force-converter" element={<ForceConverter />} />
            <Route path="/tools/density-converter" element={<DensityConverter />} />
            <Route path="/tools/torque-converter" element={<TorqueConverter />} />
            <Route path="/tools/number-words" element={<NumberToWords />} />
            <Route path="/tools/roman-numeral" element={<RomanNumeral />} />
            <Route path="/tools/timezone-converter" element={<TimezoneConverter />} />
            <Route path="/tools/color-converter" element={<ColorConverter />} />
            <Route path="/tools/currency-converter" element={<CurrencyConverter />} />
            <Route path="/tools/words-to-number" element={<WordsToNumber />} />
            <Route path="/tools/cooking-converter" element={<CookingConverter />} />
            <Route path="/tools/shoe-size" element={<ShoeSize />} />
            <Route path="/tools/clothing-size" element={<ClothingSize />} />
            <Route path="/tools/paper-size" element={<PaperSize />} />
            <Route path="/tools/aspect-ratio" element={<AspectRatioCalculator />} />
            <Route path="/tools/resolution-converter" element={<ResolutionConverter />} />
            <Route path="/tools/date-converter" element={<DateConverter />} />
            
            {/* Math Tools */}
            <Route path="/tools/percentage-calculator" element={<PercentageCalculator />} />
            <Route path="/tools/age-calculator" element={<AgeCalculator />} />
            <Route path="/tools/bmi-calculator" element={<BmiCalculator />} />
            <Route path="/tools/tip-calculator" element={<TipCalculator />} />
            <Route path="/tools/discount-calculator" element={<DiscountCalculator />} />
            <Route path="/tools/random-number" element={<RandomNumber />} />
            <Route path="/tools/number-base-converter" element={<NumberBaseConverter />} />
            <Route path="/tools/loan-calculator" element={<LoanCalculator />} />
            <Route path="/tools/compound-interest" element={<CompoundInterest />} />
            <Route path="/tools/salary-calculator" element={<SalaryCalculator />} />
            <Route path="/tools/gpa-calculator" element={<GpaCalculator />} />
            <Route path="/tools/scientific-calculator" element={<ScientificCalculator />} />
            <Route path="/tools/fraction-calculator" element={<FractionCalculator />} />
            <Route path="/tools/ratio-calculator" element={<RatioCalculator />} />
            <Route path="/tools/factorial-calculator" element={<FactorialCalculator />} />
            <Route path="/tools/prime-checker" element={<PrimeChecker />} />
            <Route path="/tools/lcm-calculator" element={<LcmCalculator />} />
            <Route path="/tools/gcd-calculator" element={<GcdCalculator />} />
            <Route path="/tools/average-calculator" element={<AverageCalculator />} />
            <Route path="/tools/square-root" element={<SquareRootCalculator />} />
            <Route path="/tools/pythagorean" element={<PythagoreanCalculator />} />
            <Route path="/tools/circle-calculator" element={<CircleCalculator />} />
            <Route path="/tools/triangle-calculator" element={<TriangleCalculator />} />
            <Route path="/tools/power-calculator" element={<PowerCalculator />} />
            <Route path="/tools/log-calculator" element={<LogCalculator />} />
            <Route path="/tools/salary-to-hourly" element={<SalaryToHourly />} />
            <Route path="/tools/mortgage-calculator" element={<MortgageCalculator />} />
            <Route path="/tools/retirement-calculator" element={<RetirementCalculator />} />
            <Route path="/tools/investment-calculator" element={<InvestmentCalculator />} />
            <Route path="/tools/tax-calculator" element={<TaxCalculator />} />
            <Route path="/tools/vat-calculator" element={<VatCalculator />} />
            <Route path="/tools/margin-calculator" element={<MarginCalculator />} />
            <Route path="/tools/inflation-calculator" element={<InflationCalculator />} />
            <Route path="/tools/unit-price-calculator" element={<UnitPriceCalculator />} />
            <Route path="/tools/fuel-cost-calculator" element={<FuelCostCalculator />} />
            
            {/* Social Media Tools */}
            <Route path="/tools/hashtag-generator" element={<HashtagGenerator />} />
            <Route path="/tools/emoji-picker" element={<EmojiPicker />} />
            <Route path="/tools/caption-case" element={<CaptionCase />} />
            <Route path="/tools/thread-formatter" element={<ThreadFormatter />} />
            <Route path="/tools/twitter-counter" element={<TwitterCounter />} />
            <Route path="/tools/instagram-fonts" element={<InstagramFonts />} />
            <Route path="/tools/social-share-links" element={<SocialShareLinks />} />
            <Route path="/tools/discord-timestamp" element={<DiscordTimestamp />} />
            <Route path="/tools/linkedin-post-formatter" element={<LinkedInPostFormatter />} />
            <Route path="/tools/twitter-intent" element={<TwitterIntent />} />
            <Route path="/tools/reddit-post-formatter" element={<RedditPostFormatter />} />
            <Route path="/tools/tiktok-caption" element={<TikTokCaption />} />
            <Route path="/tools/bio-generator" element={<BioGenerator />} />
            <Route path="/tools/social-image-sizes" element={<SocialImageSizes />} />
            <Route path="/tools/engagement-rate" element={<EngagementRate />} />
            <Route path="/tools/username-generator" element={<UsernameGenerator />} />
            <Route path="/tools/youtube-thumbnail" element={<YouTubeThumbnail />} />
            <Route path="/tools/follower-growth" element={<FollowerGrowth />} />
            <Route path="/tools/post-scheduler" element={<PostScheduler />} />
            <Route path="/tools/facebook-debugger-link" element={<FacebookDebuggerLink />} />
            
            {/* Utilities */}
            <Route path="/tools/countdown-timer" element={<CountdownTimer />} />
            <Route path="/tools/stopwatch" element={<Stopwatch />} />
            <Route path="/tools/world-clock" element={<WorldClock />} />
            <Route path="/tools/alarm-clock" element={<AlarmClock />} />
            <Route path="/tools/pomodoro-timer" element={<PomodoroTimer />} />
            <Route path="/tools/date-difference" element={<DateDifference />} />
            <Route path="/tools/week-number" element={<WeekNumber />} />
            <Route path="/tools/leap-year" element={<LeapYearChecker />} />
            <Route path="/tools/business-days" element={<BusinessDays />} />
            <Route path="/tools/notepad" element={<NotepadOnline />} />
            <Route path="/tools/todo-list" element={<TodoList />} />
            <Route path="/tools/password-strength" element={<PasswordStrength />} />
            <Route path="/tools/email-validator" element={<EmailValidator />} />
            <Route path="/tools/phone-formatter" element={<PhoneFormatter />} />
            <Route path="/tools/credit-card-validator" element={<CreditCardValidator />} />

            {/* PDF Tools */}
            <Route path="/tools/pdf-to-image" element={<PdfToImage />} />
            <Route path="/tools/merge-pdf" element={<MergePdf />} />
            <Route path="/tools/compress-pdf" element={<CompressPdf />} />
            <Route path="/tools/split-pdf" element={<SplitPdf />} />
            <Route path="/tools/rotate-pdf" element={<RotatePdf />} />
            <Route path="/tools/pdf-to-word" element={<PdfToWord />} />
            <Route path="/tools/word-to-pdf" element={<WordToPdf />} />
            <Route path="/tools/protect-pdf" element={<ProtectPdf />} />
            <Route path="/tools/unlock-pdf" element={<UnlockPdf />} />

            {/* AI Tools */}
            <Route path="/tools/ai-text-generator" element={<AiTextGenerator />} />
            <Route path="/tools/ai-image-enhancer" element={<AiImageEnhancer />} />
            <Route path="/tools/ai-smart-crop" element={<AiSmartCrop />} />
            <Route path="/tools/ai-logo-maker" element={<AiLogoMaker />} />
            <Route path="/tools/ai-resume-builder" element={<AiResumeBuilder />} />
            <Route path="/tools/ai-code-explainer" element={<AiCodeExplainer />} />
            <Route path="/tools/ai-grammar-checker" element={<AiGrammarChecker />} />
            <Route path="/tools/ai-paraphraser" element={<AiParaphraser />} />
            <Route path="/tools/ai-summarizer" element={<AiSummarizer />} />
            <Route path="/tools/ai-translator" element={<AiTranslator />} />
            <Route path="/tools/ai-email-writer" element={<AiEmailWriter />} />
            <Route path="/tools/ai-story-writer" element={<AiStoryWriter />} />
            <Route path="/tools/ai-hashtag-generator" element={<AiHashtagGenerator />} />
            <Route path="/tools/ai-product-description" element={<AiProductDescription />} />

            {/* New Tools */}
            <Route path="/tools/savings-goal-calculator" element={<SavingsGoalCalculator />} />
            <Route path="/tools/bill-splitter" element={<BillSplitter />} />
            <Route path="/tools/random-quote" element={<RandomQuote />} />
            <Route path="/tools/color-blindness-simulator" element={<ColorBlindnessSimulator />} />
            <Route path="/tools/text-encryption" element={<TextEncryption />} />
            <Route path="/tools/profit-margin-calc" element={<ProfitMarginCalc />} />
            <Route path="/tools/text-case-stats" element={<TextCaseStats />} />
            <Route path="/tools/html-entity-ref" element={<HtmlEntityRef />} />
            <Route path="/tools/color-extractor" element={<ColorExtractor />} />
            <Route path="/tools/currency-history" element={<CurrencyHistory />} />
            <Route path="/tools/focus-timer" element={<FocusTimer />} />
            <Route path="/tools/lorem-picsum-image" element={<LoremPicsumImage />} />
            
            {/* AI Tools Landing Page */}
            <Route path="/ai-tools" element={<AITools />} />

            {/* New Tools Phase 3 */}
            <Route path="/tools/date-formatter" element={<DateFormatter />} />
            <Route path="/tools/bmr-calculator" element={<BmrCalculator />} />
            <Route path="/tools/json-diff" element={<JsonDiff />} />
            <Route path="/tools/reading-time" element={<ReadingTimeCalculator />} />
            <Route path="/tools/color-mixer" element={<ColorMixer />} />

            {/* New Tools Phase 4 */}
            <Route path="/tools/color-wheel" element={<ColorWheelGenerator />} />
            <Route path="/tools/typing-speed-test" element={<TypingSpeedTest />} />
            <Route path="/tools/ip-subnet-calculator" element={<IpSubnetCalculator />} />
            <Route path="/tools/css-box-shadow" element={<CssBoxShadow />} />
            <Route path="/tools/screenshot-mockup" element={<ScreenshotMockup />} />
            <Route path="/tools/text-to-speech" element={<TextToSpeech />} />

            {/* New Tools Phase 5 */}
            <Route path="/tools/emoji-frequency" element={<EmojiFrequency />} />
            <Route path="/tools/whitespace-cleaner" element={<WhitespaceCleaner />} />
            <Route path="/tools/markdown-table" element={<MarkdownTableGenerator />} />
            <Route path="/tools/regex-cheatsheet" element={<RegexCheatsheet />} />
            <Route path="/tools/qr-reader" element={<QrCodeReader />} />

            {/* New Tools Phase 6 */}
            <Route path="/tools/char-limit-truncator" element={<CharLimitTruncator />} />
            <Route path="/tools/due-date-calculator" element={<DueDateCalculator />} />
            <Route path="/tools/hex-color-blender" element={<HexColorBlender />} />
            <Route path="/tools/json-path-finder" element={<JsonPathFinder />} />
            <Route path="/tools/website-carbon" element={<WebsiteCarbonEstimator />} />

            {/* New Tools Phase 7 */}
            <Route path="/tools/text-wrapper" element={<TextWrapper />} />
            <Route path="/tools/text-unwrapper" element={<TextUnwrapper />} />
            <Route path="/tools/nato-alphabet" element={<NatoAlphabet />} />
            <Route path="/tools/text-to-ascii" element={<TextToAscii />} />
            <Route path="/tools/number-formatter" element={<NumberFormatter />} />
            <Route path="/tools/byte-counter" element={<ByteCounter />} />
            <Route path="/tools/string-length" element={<StringLength />} />
            <Route path="/tools/epoch-converter" element={<EpochConverter />} />
            <Route path="/tools/user-agent-parser" element={<UserAgentParser />} />
            <Route path="/tools/crontab-generator" element={<CrontabGenerator />} />
            <Route path="/tools/html-preview" element={<HtmlPreview />} />
            <Route path="/tools/json-minifier" element={<JsonMinifier />} />
            <Route path="/tools/csv-viewer" element={<CsvViewer />} />
            <Route path="/tools/height-converter" element={<HeightConverter />} />
            <Route path="/tools/birthday-countdown" element={<BirthdayCountdown />} />
            <Route path="/tools/sleep-calculator" element={<SleepCalculator />} />
            <Route path="/tools/water-intake" element={<WaterIntake />} />
            <Route path="/tools/calorie-counter" element={<CalorieCounter />} />
            <Route path="/tools/grade-calculator" element={<GradeCalculator />} />
            <Route path="/tools/paycheck-calculator" element={<PaycheckCalculator />} />
            <Route path="/tools/url-shortener" element={<UrlShortener />} />
            <Route path="/tools/metric-imperial" element={<MetricImperial />} />

            {/* New Tools Phase 8 */}
            <Route path="/tools/iban-validator" element={<IbanValidator />} />
            <Route path="/tools/electricity-calculator" element={<ElectricityCalculator />} />
            <Route path="/tools/carbon-footprint" element={<CarbonFootprint />} />
            <Route path="/tools/screen-resolution-test" element={<ScreenResolutionTest />} />
            <Route path="/tools/timestamp-generator" element={<TimestampGenerator />} />
            <Route path="/tools/json-schema-generator" element={<JsonSchemaGenerator />} />
            <Route path="/tools/css-gradient-text" element={<CssGradientText />} />
            <Route path="/tools/color-name-finder" element={<ColorNameFinder />} />
            <Route path="/tools/url-validator" element={<UrlValidator />} />
            <Route path="/tools/markup-calculator" element={<MarkupCalculator />} />
            <Route path="/tools/text-sorter" element={<TextSorter />} />
            <Route path="/tools/find-replace" element={<FindReplace />} />
            <Route path="/tools/hmac-generator" element={<HmacGenerator />} />
            <Route path="/tools/love-calculator" element={<LoveCalculator />} />
            <Route path="/tools/csv-to-table" element={<CsvToTable />} />
            <Route path="/tools/body-fat-calculator" element={<BodyFatCalculator />} />
            <Route path="/tools/html-table-generator" element={<HtmlTableGenerator />} />
            <Route path="/tools/color-opacity" element={<ColorOpacity />} />
            <Route path="/tools/env-generator" element={<EnvGenerator />} />
            <Route path="/tools/macro-calculator" element={<MacroCalculator />} />
            <Route path="/tools/tailwind-converter" element={<TailwindConverter />} />
            <Route path="/tools/lorem-ipsum-paragraph" element={<LoremIpsumParagraph />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
            </TooltipProvider>
          </AuthProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
