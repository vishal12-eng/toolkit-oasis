import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "@/contexts/AuthContext";
import ErrorBoundary from "@/components/ErrorBoundary";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Lazy load pages
const Category = lazy(() => import("./pages/Category"));
const Categories = lazy(() => import("./pages/Categories"));
const Search = lazy(() => import("./pages/Search"));
const AllTools = lazy(() => import("./pages/AllTools"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Sitemap = lazy(() => import("./pages/Sitemap"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Auth = lazy(() => import("./pages/Auth"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Profile = lazy(() => import("./pages/Profile"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const PaymentSuccess = lazy(() => import("./pages/PaymentSuccess"));
const FAQ = lazy(() => import("./pages/FAQ"));
const AdminAds = lazy(() => import("./pages/AdminAds"));
const AITools = lazy(() => import("./pages/AITools"));

// PDF Tools
const PdfToImage = lazy(() => import("./pages/tools/PdfToImage"));
const MergePdf = lazy(() => import("./pages/tools/MergePdf"));
const CompressPdf = lazy(() => import("./pages/tools/CompressPdf"));
const SplitPdf = lazy(() => import("./pages/tools/SplitPdf"));
const RotatePdf = lazy(() => import("./pages/tools/RotatePdf"));
const PdfToWord = lazy(() => import("./pages/tools/PdfToWord"));
const WordToPdf = lazy(() => import("./pages/tools/WordToPdf"));
const ProtectPdf = lazy(() => import("./pages/tools/ProtectPdf"));
const UnlockPdf = lazy(() => import("./pages/tools/UnlockPdf"));

// AI Tools
const AiTextGenerator = lazy(() => import("./pages/tools/AiTextGenerator"));
const AiImageEnhancer = lazy(() => import("./pages/tools/AiImageEnhancer"));
const AiSmartCrop = lazy(() => import("./pages/tools/AiSmartCrop"));
const AiLogoMaker = lazy(() => import("./pages/tools/AiLogoMaker"));
const AiResumeBuilder = lazy(() => import("./pages/tools/AiResumeBuilder"));
const AiCodeExplainer = lazy(() => import("./pages/tools/AiCodeExplainer"));
const AiGrammarChecker = lazy(() => import("./pages/tools/AiGrammarChecker"));
const AiParaphraser = lazy(() => import("./pages/tools/AiParaphraser"));
const AiSummarizer = lazy(() => import("./pages/tools/AiSummarizer"));
const AiTranslator = lazy(() => import("./pages/tools/AiTranslator"));
const AiEmailWriter = lazy(() => import("./pages/tools/AiEmailWriter"));
const AiStoryWriter = lazy(() => import("./pages/tools/AiStoryWriter"));
const AiHashtagGenerator = lazy(() => import("./pages/tools/AiHashtagGenerator"));
const AiProductDescription = lazy(() => import("./pages/tools/AiProductDescription"));
const AiBlogWriter = lazy(() => import("./pages/tools/AiBlogWriter"));
const AiCaptionGenerator = lazy(() => import("./pages/tools/AiCaptionGenerator"));
const AiHeadlineGenerator = lazy(() => import("./pages/tools/AiHeadlineGenerator"));
const AiSlogan = lazy(() => import("./pages/tools/AiSlogan"));
const AiMetaDescription = lazy(() => import("./pages/tools/AiMetaDescription"));
const AiTweetWriter = lazy(() => import("./pages/tools/AiTweetWriter"));
const AiAdCopy = lazy(() => import("./pages/tools/AiAdCopy"));
const AiBusinessName = lazy(() => import("./pages/tools/AiBusinessName"));
const AiReviewWriter = lazy(() => import("./pages/tools/AiReviewWriter"));
const AiVideoScript = lazy(() => import("./pages/tools/AiVideoScript"));
const AiLinkedinPost = lazy(() => import("./pages/tools/AiLinkedinPost"));
const AiQuestionAnswer = lazy(() => import("./pages/tools/AiQuestionAnswer"));
const AiDomainGenerator = lazy(() => import("./pages/tools/AiDomainGenerator"));
const AiOutlineGenerator = lazy(() => import("./pages/tools/AiOutlineGenerator"));
const AiBookSummary = lazy(() => import("./pages/tools/AiBookSummary"));
const AiPlagiarismChecker = lazy(() => import("./pages/tools/AiPlagiarismChecker"));

// Text Tools
const WordCounter = lazy(() => import("./pages/tools/WordCounter"));
const CaseConverter = lazy(() => import("./pages/tools/CaseConverter"));
const LoremIpsum = lazy(() => import("./pages/tools/LoremIpsum"));
const TextReverser = lazy(() => import("./pages/tools/TextReverser"));
const TextToSlug = lazy(() => import("./pages/tools/TextToSlug"));
const RemoveDuplicates = lazy(() => import("./pages/tools/RemoveDuplicates"));
const SortLines = lazy(() => import("./pages/tools/SortLines"));
const StripHtml = lazy(() => import("./pages/tools/StripHtml"));
const AddLineNumbers = lazy(() => import("./pages/tools/AddLineNumbers"));
const TextToBinary = lazy(() => import("./pages/tools/TextToBinary"));
const BinaryToText = lazy(() => import("./pages/tools/BinaryToText"));
const TextToHex = lazy(() => import("./pages/tools/TextToHex"));
const HexToText = lazy(() => import("./pages/tools/HexToText"));
const MorseEncoder = lazy(() => import("./pages/tools/MorseEncoder"));
const MorseDecoder = lazy(() => import("./pages/tools/MorseDecoder"));
const TextRepeat = lazy(() => import("./pages/tools/TextRepeat"));
const WordFrequency = lazy(() => import("./pages/tools/WordFrequency"));
const ExtractEmails = lazy(() => import("./pages/tools/ExtractEmails"));
const ExtractUrls = lazy(() => import("./pages/tools/ExtractUrls"));
const CharacterCounter = lazy(() => import("./pages/tools/CharacterCounter"));
const TextDiff = lazy(() => import("./pages/tools/TextDiff"));
const PigLatin = lazy(() => import("./pages/tools/PigLatin"));
const FancyText = lazy(() => import("./pages/tools/FancyText"));
const InvisibleText = lazy(() => import("./pages/tools/InvisibleText"));
const TextStats = lazy(() => import("./pages/tools/TextStats"));

// Developer Tools
const JsonFormatter = lazy(() => import("./pages/tools/JsonFormatter"));
const Base64Encode = lazy(() => import("./pages/tools/Base64Encode"));
const Base64Decode = lazy(() => import("./pages/tools/Base64Decode"));
const UrlEncode = lazy(() => import("./pages/tools/UrlEncode"));
const UrlDecode = lazy(() => import("./pages/tools/UrlDecode"));
const HtmlEncode = lazy(() => import("./pages/tools/HtmlEncode"));
const HtmlDecode = lazy(() => import("./pages/tools/HtmlDecode"));
const CssMinifier = lazy(() => import("./pages/tools/CssMinifier"));
const JsMinifier = lazy(() => import("./pages/tools/JsMinifier"));
const RegexTester = lazy(() => import("./pages/tools/RegexTester"));
const HashGenerator = lazy(() => import("./pages/tools/HashGenerator"));
const JwtDecoder = lazy(() => import("./pages/tools/JwtDecoder"));
const UnixTimestamp = lazy(() => import("./pages/tools/UnixTimestamp"));
const JsonToXml = lazy(() => import("./pages/tools/JsonToXml"));
const JsonToCsv = lazy(() => import("./pages/tools/JsonToCsv"));
const CsvToJson = lazy(() => import("./pages/tools/CsvToJson"));
const MarkdownToHtml = lazy(() => import("./pages/tools/MarkdownToHtml"));
const CronParser = lazy(() => import("./pages/tools/CronParser"));
const CssBeautifier = lazy(() => import("./pages/tools/CssBeautifier"));
const JsBeautifier = lazy(() => import("./pages/tools/JsBeautifier"));
const HtmlMinifier = lazy(() => import("./pages/tools/HtmlMinifier"));
const HtmlBeautifier = lazy(() => import("./pages/tools/HtmlBeautifier"));
const XmlToJson = lazy(() => import("./pages/tools/XmlToJson"));
const HtmlToMarkdown = lazy(() => import("./pages/tools/HtmlToMarkdown"));
const SqlFormatter = lazy(() => import("./pages/tools/SqlFormatter"));
const StringEscape = lazy(() => import("./pages/tools/StringEscape"));
const UrlParser = lazy(() => import("./pages/tools/UrlParser"));
const JsonValidator = lazy(() => import("./pages/tools/JsonValidator"));
const XmlFormatter = lazy(() => import("./pages/tools/XmlFormatter"));
const XmlValidator = lazy(() => import("./pages/tools/XmlValidator"));
const IpLookup = lazy(() => import("./pages/tools/IpLookup"));
const HttpStatusCodes = lazy(() => import("./pages/tools/HttpStatusCodes"));
const JsonToYaml = lazy(() => import("./pages/tools/JsonToYaml"));
const YamlToJson = lazy(() => import("./pages/tools/YamlToJson"));
const BarcodeGenerator = lazy(() => import("./pages/tools/BarcodeGenerator"));

// Image Tools
const ColorPicker = lazy(() => import("./pages/tools/ColorPicker"));
const GradientGenerator = lazy(() => import("./pages/tools/GradientGenerator"));
const ColorPalette = lazy(() => import("./pages/tools/ColorPalette"));
const ImageToBase64 = lazy(() => import("./pages/tools/ImageToBase64"));
const ColorContrast = lazy(() => import("./pages/tools/ColorContrast"));
const HexToRgb = lazy(() => import("./pages/tools/HexToRgb"));
const RgbToHex = lazy(() => import("./pages/tools/RgbToHex"));
const HslConverter = lazy(() => import("./pages/tools/HslConverter"));
const PlaceholderImage = lazy(() => import("./pages/tools/PlaceholderImage"));
const ColorShades = lazy(() => import("./pages/tools/ColorShades"));
const PngToJpg = lazy(() => import("./pages/tools/PngToJpg"));
const JpgToPng = lazy(() => import("./pages/tools/JpgToPng"));
const ImageResizer = lazy(() => import("./pages/tools/ImageResizer"));
const ImageCropper = lazy(() => import("./pages/tools/ImageCropper"));
const ImageRotator = lazy(() => import("./pages/tools/ImageRotator"));
const ImageFlipper = lazy(() => import("./pages/tools/ImageFlipper"));
const ImageCompressor = lazy(() => import("./pages/tools/ImageCompressor"));
const SvgToCss = lazy(() => import("./pages/tools/SvgToCss"));
const FaviconGenerator = lazy(() => import("./pages/tools/FaviconGenerator"));
const WatermarkRemover = lazy(() => import("./pages/tools/WatermarkRemover"));
const BackgroundRemover = lazy(() => import("./pages/tools/BackgroundRemover"));
const ImageColorizer = lazy(() => import("./pages/tools/ImageColorizer"));

// Generators
const PasswordGenerator = lazy(() => import("./pages/tools/PasswordGenerator"));
const QRGenerator = lazy(() => import("./pages/tools/QRGenerator"));
const UUIDGenerator = lazy(() => import("./pages/tools/UUIDGenerator"));
const DiceRoller = lazy(() => import("./pages/tools/DiceRoller"));
const FakeName = lazy(() => import("./pages/tools/FakeName"));
const RandomColor = lazy(() => import("./pages/tools/RandomColor"));
const RandomString = lazy(() => import("./pages/tools/RandomString"));
const RandomWord = lazy(() => import("./pages/tools/RandomWord"));
const RandomDate = lazy(() => import("./pages/tools/RandomDate"));
const ApiKeyGenerator = lazy(() => import("./pages/tools/ApiKeyGenerator"));
const FakeEmail = lazy(() => import("./pages/tools/FakeEmail"));
const FakePhone = lazy(() => import("./pages/tools/FakePhone"));
const FakeAddress = lazy(() => import("./pages/tools/FakeAddress"));
const CreditCardGenerator = lazy(() => import("./pages/tools/CreditCardGenerator"));
const LicenseKeyGenerator = lazy(() => import("./pages/tools/LicenseKeyGenerator"));
const HtpasswdGenerator = lazy(() => import("./pages/tools/HtpasswdGenerator"));
const SlugGenerator = lazy(() => import("./pages/tools/SlugGenerator"));
const RandomEmoji = lazy(() => import("./pages/tools/RandomEmoji"));
const RandomSentence = lazy(() => import("./pages/tools/RandomSentence"));
const RandomParagraph = lazy(() => import("./pages/tools/RandomParagraph"));
const RandomTime = lazy(() => import("./pages/tools/RandomTime"));
const PlaceholderText = lazy(() => import("./pages/tools/PlaceholderText"));
const FlipCoin = lazy(() => import("./pages/tools/FlipCoin"));
const SpinWheel = lazy(() => import("./pages/tools/SpinWheel"));
const TeamPicker = lazy(() => import("./pages/tools/TeamPicker"));
const ShuffleList = lazy(() => import("./pages/tools/ShuffleList"));
const PickRandom = lazy(() => import("./pages/tools/PickRandom"));
const LotteryNumbers = lazy(() => import("./pages/tools/LotteryNumbers"));

// SEO Tools
const MetaTagGenerator = lazy(() => import("./pages/tools/MetaTagGenerator"));
const RobotsTxtGenerator = lazy(() => import("./pages/tools/RobotsTxtGenerator"));
const KeywordDensity = lazy(() => import("./pages/tools/KeywordDensity"));
const OpenGraphGenerator = lazy(() => import("./pages/tools/OpenGraphGenerator"));
const SitemapGenerator = lazy(() => import("./pages/tools/SitemapGenerator"));
const TwitterCardGenerator = lazy(() => import("./pages/tools/TwitterCardGenerator"));
const SchemaGenerator = lazy(() => import("./pages/tools/SchemaGenerator"));
const PageTitleChecker = lazy(() => import("./pages/tools/PageTitleChecker"));
const MetaDescriptionChecker = lazy(() => import("./pages/tools/MetaDescriptionChecker"));
const CanonicalTagGenerator = lazy(() => import("./pages/tools/CanonicalTagGenerator"));
const HreflangGenerator = lazy(() => import("./pages/tools/HreflangGenerator"));
const HtaccessRedirect = lazy(() => import("./pages/tools/HtaccessRedirect"));
const SerpPreview = lazy(() => import("./pages/tools/SerpPreview"));
const HeadingChecker = lazy(() => import("./pages/tools/HeadingChecker"));
const ReadabilityChecker = lazy(() => import("./pages/tools/ReadabilityChecker"));
const AltTagChecker = lazy(() => import("./pages/tools/AltTagChecker"));
const DomainAgeCalculator = lazy(() => import("./pages/tools/DomainAgeCalculator"));
const PageSpeedLink = lazy(() => import("./pages/tools/PageSpeedLink"));
const GoogleIndexChecker = lazy(() => import("./pages/tools/GoogleIndexChecker"));
const MobileFriendlyTest = lazy(() => import("./pages/tools/MobileFriendlyTest"));
const SeoContentAnalyzer = lazy(() => import("./pages/tools/SeoContentAnalyzer"));
const KeywordExtractor = lazy(() => import("./pages/tools/KeywordExtractor"));
const AnchorTextAnalyzer = lazy(() => import("./pages/tools/AnchorTextAnalyzer"));
const BacklinkChecker = lazy(() => import("./pages/tools/BacklinkChecker"));

// Converters
const TemperatureConverter = lazy(() => import("./pages/tools/TemperatureConverter"));
const LengthConverter = lazy(() => import("./pages/tools/LengthConverter"));
const WeightConverter = lazy(() => import("./pages/tools/WeightConverter"));
const VolumeConverter = lazy(() => import("./pages/tools/VolumeConverter"));
const SpeedConverter = lazy(() => import("./pages/tools/SpeedConverter"));
const DataStorageConverter = lazy(() => import("./pages/tools/DataStorageConverter"));
const AreaConverter = lazy(() => import("./pages/tools/AreaConverter"));
const TimeConverter = lazy(() => import("./pages/tools/TimeConverter"));
const PressureConverter = lazy(() => import("./pages/tools/PressureConverter"));
const EnergyConverter = lazy(() => import("./pages/tools/EnergyConverter"));
const AngleConverter = lazy(() => import("./pages/tools/AngleConverter"));
const FrequencyConverter = lazy(() => import("./pages/tools/FrequencyConverter"));
const FuelEconomyConverter = lazy(() => import("./pages/tools/FuelEconomyConverter"));
const PowerConverter = lazy(() => import("./pages/tools/PowerConverter"));
const ForceConverter = lazy(() => import("./pages/tools/ForceConverter"));
const DensityConverter = lazy(() => import("./pages/tools/DensityConverter"));
const TorqueConverter = lazy(() => import("./pages/tools/TorqueConverter"));
const NumberToWords = lazy(() => import("./pages/tools/NumberToWords"));
const RomanNumeral = lazy(() => import("./pages/tools/RomanNumeral"));
const TimezoneConverter = lazy(() => import("./pages/tools/TimezoneConverter"));
const ColorConverter = lazy(() => import("./pages/tools/ColorConverter"));
const CurrencyConverter = lazy(() => import("./pages/tools/CurrencyConverter"));
const WordsToNumber = lazy(() => import("./pages/tools/WordsToNumber"));
const CookingConverter = lazy(() => import("./pages/tools/CookingConverter"));
const ShoeSize = lazy(() => import("./pages/tools/ShoeSize"));
const ClothingSize = lazy(() => import("./pages/tools/ClothingSize"));
const PaperSize = lazy(() => import("./pages/tools/PaperSize"));
const AspectRatioCalculator = lazy(() => import("./pages/tools/AspectRatioCalculator"));
const ResolutionConverter = lazy(() => import("./pages/tools/ResolutionConverter"));
const DateConverter = lazy(() => import("./pages/tools/DateConverter"));

// Math Tools
const PercentageCalculator = lazy(() => import("./pages/tools/PercentageCalculator"));
const AgeCalculator = lazy(() => import("./pages/tools/AgeCalculator"));
const BmiCalculator = lazy(() => import("./pages/tools/BmiCalculator"));
const TipCalculator = lazy(() => import("./pages/tools/TipCalculator"));
const DiscountCalculator = lazy(() => import("./pages/tools/DiscountCalculator"));
const RandomNumber = lazy(() => import("./pages/tools/RandomNumber"));
const NumberBaseConverter = lazy(() => import("./pages/tools/NumberBaseConverter"));
const LoanCalculator = lazy(() => import("./pages/tools/LoanCalculator"));
const CompoundInterest = lazy(() => import("./pages/tools/CompoundInterest"));
const SalaryCalculator = lazy(() => import("./pages/tools/SalaryCalculator"));
const GpaCalculator = lazy(() => import("./pages/tools/GpaCalculator"));
const ScientificCalculator = lazy(() => import("./pages/tools/ScientificCalculator"));
const FractionCalculator = lazy(() => import("./pages/tools/FractionCalculator"));
const RatioCalculator = lazy(() => import("./pages/tools/RatioCalculator"));
const FactorialCalculator = lazy(() => import("./pages/tools/FactorialCalculator"));
const PrimeChecker = lazy(() => import("./pages/tools/PrimeChecker"));
const LcmCalculator = lazy(() => import("./pages/tools/LcmCalculator"));
const GcdCalculator = lazy(() => import("./pages/tools/GcdCalculator"));
const AverageCalculator = lazy(() => import("./pages/tools/AverageCalculator"));
const SquareRootCalculator = lazy(() => import("./pages/tools/SquareRootCalculator"));
const PythagoreanCalculator = lazy(() => import("./pages/tools/PythagoreanCalculator"));
const CircleCalculator = lazy(() => import("./pages/tools/CircleCalculator"));
const TriangleCalculator = lazy(() => import("./pages/tools/TriangleCalculator"));
const PowerCalculator = lazy(() => import("./pages/tools/PowerCalculator"));
const LogCalculator = lazy(() => import("./pages/tools/LogCalculator"));
const SalaryToHourly = lazy(() => import("./pages/tools/SalaryToHourly"));
const MortgageCalculator = lazy(() => import("./pages/tools/MortgageCalculator"));
const RetirementCalculator = lazy(() => import("./pages/tools/RetirementCalculator"));
const InvestmentCalculator = lazy(() => import("./pages/tools/InvestmentCalculator"));
const TaxCalculator = lazy(() => import("./pages/tools/TaxCalculator"));
const VatCalculator = lazy(() => import("./pages/tools/VatCalculator"));
const MarginCalculator = lazy(() => import("./pages/tools/MarginCalculator"));
const InflationCalculator = lazy(() => import("./pages/tools/InflationCalculator"));
const UnitPriceCalculator = lazy(() => import("./pages/tools/UnitPriceCalculator"));
const FuelCostCalculator = lazy(() => import("./pages/tools/FuelCostCalculator"));

// Social Media Tools
const HashtagGenerator = lazy(() => import("./pages/tools/HashtagGenerator"));
const EmojiPicker = lazy(() => import("./pages/tools/EmojiPicker"));
const CaptionCase = lazy(() => import("./pages/tools/CaptionCase"));
const ThreadFormatter = lazy(() => import("./pages/tools/ThreadFormatter"));
const TwitterCounter = lazy(() => import("./pages/tools/TwitterCounter"));
const InstagramFonts = lazy(() => import("./pages/tools/InstagramFonts"));
const SocialShareLinks = lazy(() => import("./pages/tools/SocialShareLinks"));
const DiscordTimestamp = lazy(() => import("./pages/tools/DiscordTimestamp"));
const LinkedInPostFormatter = lazy(() => import("./pages/tools/LinkedInPostFormatter"));
const TwitterIntent = lazy(() => import("./pages/tools/TwitterIntent"));
const RedditPostFormatter = lazy(() => import("./pages/tools/RedditPostFormatter"));
const TikTokCaption = lazy(() => import("./pages/tools/TikTokCaption"));
const BioGenerator = lazy(() => import("./pages/tools/BioGenerator"));
const SocialImageSizes = lazy(() => import("./pages/tools/SocialImageSizes"));
const EngagementRate = lazy(() => import("./pages/tools/EngagementRate"));
const UsernameGenerator = lazy(() => import("./pages/tools/UsernameGenerator"));
const YouTubeThumbnail = lazy(() => import("./pages/tools/YouTubeThumbnail"));
const FollowerGrowth = lazy(() => import("./pages/tools/FollowerGrowth"));
const PostScheduler = lazy(() => import("./pages/tools/PostScheduler"));
const FacebookDebuggerLink = lazy(() => import("./pages/tools/FacebookDebuggerLink"));

// Utilities
const CountdownTimer = lazy(() => import("./pages/tools/CountdownTimer"));
const Stopwatch = lazy(() => import("./pages/tools/Stopwatch"));
const WorldClock = lazy(() => import("./pages/tools/WorldClock"));
const AlarmClock = lazy(() => import("./pages/tools/AlarmClock"));
const PomodoroTimer = lazy(() => import("./pages/tools/PomodoroTimer"));
const DateDifference = lazy(() => import("./pages/tools/DateDifference"));
const WeekNumber = lazy(() => import("./pages/tools/WeekNumber"));
const LeapYearChecker = lazy(() => import("./pages/tools/LeapYearChecker"));
const BusinessDays = lazy(() => import("./pages/tools/BusinessDays"));
const NotepadOnline = lazy(() => import("./pages/tools/NotepadOnline"));
const TodoList = lazy(() => import("./pages/tools/TodoList"));
const PasswordStrength = lazy(() => import("./pages/tools/PasswordStrength"));
const EmailValidator = lazy(() => import("./pages/tools/EmailValidator"));
const PhoneFormatter = lazy(() => import("./pages/tools/PhoneFormatter"));
const CreditCardValidator = lazy(() => import("./pages/tools/CreditCardValidator"));

// New Tools
const SavingsGoalCalculator = lazy(() => import("./pages/tools/SavingsGoalCalculator"));
const BillSplitter = lazy(() => import("./pages/tools/BillSplitter"));
const RandomQuote = lazy(() => import("./pages/tools/RandomQuote"));
const ColorBlindnessSimulator = lazy(() => import("./pages/tools/ColorBlindnessSimulator"));
const TextEncryption = lazy(() => import("./pages/tools/TextEncryption"));
const ProfitMarginCalc = lazy(() => import("./pages/tools/ProfitMarginCalc"));
const TextCaseStats = lazy(() => import("./pages/tools/TextCaseStats"));
const HtmlEntityRef = lazy(() => import("./pages/tools/HtmlEntityRef"));
const ColorExtractor = lazy(() => import("./pages/tools/ColorExtractor"));
const CurrencyHistory = lazy(() => import("./pages/tools/CurrencyHistory"));
const FocusTimer = lazy(() => import("./pages/tools/FocusTimer"));
const LoremPicsumImage = lazy(() => import("./pages/tools/LoremPicsumImage"));

// New Tools Phase 3
const DateFormatter = lazy(() => import("./pages/tools/DateFormatter"));
const BmrCalculator = lazy(() => import("./pages/tools/BmrCalculator"));
const JsonDiff = lazy(() => import("./pages/tools/JsonDiff"));
const ReadingTimeCalculator = lazy(() => import("./pages/tools/ReadingTimeCalculator"));
const ColorMixer = lazy(() => import("./pages/tools/ColorMixer"));

// New Tools Phase 4
const ColorWheelGenerator = lazy(() => import("./pages/tools/ColorWheelGenerator"));
const TypingSpeedTest = lazy(() => import("./pages/tools/TypingSpeedTest"));
const IpSubnetCalculator = lazy(() => import("./pages/tools/IpSubnetCalculator"));
const CssBoxShadow = lazy(() => import("./pages/tools/CssBoxShadow"));
const ScreenshotMockup = lazy(() => import("./pages/tools/ScreenshotMockup"));
const TextToSpeech = lazy(() => import("./pages/tools/TextToSpeech"));

// New Tools Phase 5
const EmojiFrequency = lazy(() => import("./pages/tools/EmojiFrequency"));
const WhitespaceCleaner = lazy(() => import("./pages/tools/WhitespaceCleaner"));
const MarkdownTableGenerator = lazy(() => import("./pages/tools/MarkdownTableGenerator"));
const RegexCheatsheet = lazy(() => import("./pages/tools/RegexCheatsheet"));
const QrCodeReader = lazy(() => import("./pages/tools/QrCodeReader"));

// New Tools Phase 6
const CharLimitTruncator = lazy(() => import("./pages/tools/CharLimitTruncator"));
const DueDateCalculator = lazy(() => import("./pages/tools/DueDateCalculator"));
const HexColorBlender = lazy(() => import("./pages/tools/HexColorBlender"));
const JsonPathFinder = lazy(() => import("./pages/tools/JsonPathFinder"));
const WebsiteCarbonEstimator = lazy(() => import("./pages/tools/WebsiteCarbonEstimator"));

// New Tools Phase 7
const TextWrapper = lazy(() => import("./pages/tools/TextWrapper"));
const TextUnwrapper = lazy(() => import("./pages/tools/TextUnwrapper"));
const NatoAlphabet = lazy(() => import("./pages/tools/NatoAlphabet"));
const TextToAscii = lazy(() => import("./pages/tools/TextToAscii"));
const NumberFormatter = lazy(() => import("./pages/tools/NumberFormatter"));
const ByteCounter = lazy(() => import("./pages/tools/ByteCounter"));
const StringLength = lazy(() => import("./pages/tools/StringLength"));
const EpochConverter = lazy(() => import("./pages/tools/EpochConverter"));
const UserAgentParser = lazy(() => import("./pages/tools/UserAgentParser"));
const CrontabGenerator = lazy(() => import("./pages/tools/CrontabGenerator"));
const HtmlPreview = lazy(() => import("./pages/tools/HtmlPreview"));
const JsonMinifier = lazy(() => import("./pages/tools/JsonMinifier"));
const CsvViewer = lazy(() => import("./pages/tools/CsvViewer"));
const HeightConverter = lazy(() => import("./pages/tools/HeightConverter"));
const BirthdayCountdown = lazy(() => import("./pages/tools/BirthdayCountdown"));
const SleepCalculator = lazy(() => import("./pages/tools/SleepCalculator"));
const WaterIntake = lazy(() => import("./pages/tools/WaterIntake"));
const CalorieCounter = lazy(() => import("./pages/tools/CalorieCounter"));
const GradeCalculator = lazy(() => import("./pages/tools/GradeCalculator"));
const PaycheckCalculator = lazy(() => import("./pages/tools/PaycheckCalculator"));
const UrlShortener = lazy(() => import("./pages/tools/UrlShortener"));
const MetricImperial = lazy(() => import("./pages/tools/MetricImperial"));

// New Tools Phase 8
const IbanValidator = lazy(() => import("./pages/tools/IbanValidator"));
const ElectricityCalculator = lazy(() => import("./pages/tools/ElectricityCalculator"));
const CarbonFootprint = lazy(() => import("./pages/tools/CarbonFootprint"));
const ScreenResolutionTest = lazy(() => import("./pages/tools/ScreenResolutionTest"));
const TimestampGenerator = lazy(() => import("./pages/tools/TimestampGenerator"));
const JsonSchemaGenerator = lazy(() => import("./pages/tools/JsonSchemaGenerator"));
const CssGradientText = lazy(() => import("./pages/tools/CssGradientText"));
const ColorNameFinder = lazy(() => import("./pages/tools/ColorNameFinder"));
const UrlValidator = lazy(() => import("./pages/tools/UrlValidator"));
const MarkupCalculator = lazy(() => import("./pages/tools/MarkupCalculator"));
const TextSorter = lazy(() => import("./pages/tools/TextSorter"));
const FindReplace = lazy(() => import("./pages/tools/FindReplace"));
const HmacGenerator = lazy(() => import("./pages/tools/HmacGenerator"));
const LoveCalculator = lazy(() => import("./pages/tools/LoveCalculator"));
const CsvToTable = lazy(() => import("./pages/tools/CsvToTable"));
const BodyFatCalculator = lazy(() => import("./pages/tools/BodyFatCalculator"));
const HtmlTableGenerator = lazy(() => import("./pages/tools/HtmlTableGenerator"));
const ColorOpacity = lazy(() => import("./pages/tools/ColorOpacity"));
const EnvGenerator = lazy(() => import("./pages/tools/EnvGenerator"));
const MacroCalculator = lazy(() => import("./pages/tools/MacroCalculator"));
const TailwindConverter = lazy(() => import("./pages/tools/TailwindConverter"));
const LoremIpsumParagraph = lazy(() => import("./pages/tools/LoremIpsumParagraph"));

const queryClient = new QueryClient();

const Loading = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent" />
  </div>
);

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <AuthProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <Suspense fallback={<Loading />}>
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
                  
                  {/* AI Tools */}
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
              </Suspense>
              </TooltipProvider>
            </AuthProvider>
          </BrowserRouter>
        </QueryClientProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
