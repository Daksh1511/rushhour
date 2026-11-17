// rushhour-contract.ts   CONTRACT_VERSION 1.0.0
// Single source of truth. Both teams copy this file UNCHANGED into /contract.
// Rules: all data is JSON-serialisable. All money is whole US dollars (integers).
// The engine is PURE: no I/O, no Date.now(), no Math.random(), no input mutation.
 
export const CONTRACT_VERSION = "1.0.0";
 
export type ChallengeId = "supply_inventory" | "promotion_demand" | "staffing_capacity"
  | "pricing_profit" | "experience_reputation";
export type Volatility = "steady" | "variable" | "unpredictable";
export type SkinId = "food_truck" | "small_restaurant" | "large_restaurant"; // looks only
export type MonthId = "oct" | "nov" | "dec" | "jan";
export type WeekNo = 1 | 2 | 3 | 4;
export type DayNo = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type GoalId = "cash_stability" | "service_quality" | "controlled_growth"
  | "reduce_waste" | "better_reviews";
export type ConstraintId = "cash" | "kitchen_capacity" | "staff"
  | "supplier_reliability" | "customer_awareness";
export type Phase = "forecast" | "planning" | "running" | "awaiting_choice"
  | "month_review" | "complete";
 
/* ---------- INPUT: produced by the UI onboarding, consumed by createCampaign ---------- */
export interface ScenarioSetup {
  contractVersion: string;
  situationId: string;      // must exist in Catalog.situations
  challenge: ChallengeId;   // must equal the situation's challenge
  cuisineLabel: string;     // flavour text only, never changes rules
  goal: GoalId;
  constraint: ConstraintId;
  volatility: Volatility;
  skin: SkinId;             // stored and echoed back; NEVER read by any rule
  seed?: number;            // uint32. UI always supplies a random one; if absent the engine derives a fixed hash of the setup
}
 
/* ---------- CATALOG: the engine tells the UI what exists ---------- */
export interface OptionInfo { id: string; label: string; help?: string }
export interface SituationInfo {
  id: string; challenge: ChallengeId; title: string; summary: string;
  keywords: string[];       // synonyms the UI matcher may use
  startingHighlights: string[];   // plain-language bullets for the confirm screen
}
export interface Catalog {
  contractVersion: string;
  challenges: (OptionInfo & { id: ChallengeId; keywords: string[] })[];
  situations: SituationInfo[];
  goals: (OptionInfo & { id: GoalId })[];
  constraints: (OptionInfo & { id: ConstraintId })[];
  volatilities: (OptionInfo & { id: Volatility })[];
  scoringWeights: { reviews: number; profit: number; popularity: number; goal: number };
}
 
/* ---------- PLAYER ACTIONS ---------- */
export interface MonthlyPlan {
  purchasing: "lean" | "standard" | "stock_up";
  backupSupplier: boolean;
  staffingHours: 1 | 2 | 3 | 4 | 5;
  training: boolean;
  priceAdjustPct: number;       // integer -10..15
  promotion: "none" | "weekday_deal" | "loyalty_stamp" | "local_ads";
  promotionBudget: number;      // 0..2000
  cashReserve: number;          // 0..current cash; spendable cash = cash - reserve
}
export interface AdvanceRequest { until: "next_day" | "next_week" | "next_stop" }
export type RestartMode = "retry_season" | "new_version";
 
/* ---------- STATE (UI may read everything except 'internal') ---------- */
export interface Metrics {
  cash: number; popularity: number;   // 0..100
  reviews: number;                    // 1.0..5.0, one decimal
  profitMonth: number; profitSeason: number;
  stockServings: number; staffMorale: number; supplierTrust: number; // 0..100
  avgWaitMinutes: number; wastePct: number;
}
export interface LedgerEntry {
  id: string; month: MonthId; week: WeekNo; day: DayNo;
  kind: "revenue" | "ingredients_bought" | "ingredients_used" | "wages" | "rent"
    | "other" | "promotion" | "waste" | "event" | "reserve";
  cashDelta: number;      // effect on cash
  profitDelta: number;    // effect on profit (differs from cash for stock purchases)
  cause: string;          // plain-language cause, used by explanations
  sourceId?: string;      // eventId / commitmentId / planned item
}
export interface Commitment {
  id: string; kind: "supplier_contract" | "catering_booking" | "hiring" | "loan" | "promotion";
  title: string; dueMonth: MonthId; dueWeek: WeekNo;
  cashImpact: number; capacityImpactPct: number;
  status: "open" | "met" | "failed" | "cancelled";
}
export interface DecisionChoice {
  id: string; label: string; detail: string;
  hints: string[];          // plain-language costs/benefits; the UI never computes numbers
  enabled: boolean; disabledReason?: string;
}
export interface DecisionCard {
  eventId: string; templateId: string; title: string; body: string;
  urgency: "info" | "important" | "urgent"; whyNow: string; choices: DecisionChoice[];
}
export interface DecisionRecord {
  eventId: string; templateId: string; month: MonthId; week: WeekNo;
  choiceId: string; choiceLabel: string; resultSummary: string;
}
export interface AdjustmentOption { id: string; label: string; effectSummary: string }
export interface Observation {
  id: string; month: MonthId; week: WeekNo; text: string;
  severity: "info" | "warning" | "good"; adjustmentId?: string;
}
export interface Explanation {
  id: string; metric: "cash" | "profit" | "reviews" | "popularity" | "waste" | "wait";
  summary: string;
  causes: { label: string; amount?: number; ledgerIds: string[] }[];
}
export interface MonthReview {
  month: MonthId; revenue: number; profit: number; cashStart: number; cashEnd: number;
  popularityStart: number; popularityEnd: number; reviewsStart: number; reviewsEnd: number;
  explanations: Explanation[]; carriedForward: Commitment[]; nextMonthRisks: string[];
}
export interface Forecast {
  month: MonthId; role: string; demandOutlook: "low" | "growing" | "peak" | "slowing";
  expectedLoadPct: number;    // expected demand vs current capacity, as a percent
  knownEvents: string[]; risks: string[]; commitmentsDue: Commitment[];
  reliability: "high" | "medium" | "low";   // depends on volatility
}
 
/* ---------- SCENE: what the UI draws. Abstract on purpose (skin-independent) ---------- */
export type StationId = "prep" | "cooking" | "pickup" | "front";
export interface SceneSnapshot {
  month: MonthId; week: WeekNo; day: DayNo;
  arrivalGroups: number;            // representative groups arriving this step (max 12)
  queueLength: number; waitMinutes: number;
  occupiedSlots: number; totalSlots: number;   // abstract service slots; UI maps to tables/window
  unavailableDishes: string[];
  backlogStations: StationId[];
  departures: { reaction: "happy" | "neutral" | "annoyed" | "left_waiting"; count: number }[];
}
 
export interface CampaignState {
  contractVersion: string; campaignId: string; runNumber: number;
  setup: ScenarioSetup; seed: number; rngCursor: number;
  month: MonthId; week: WeekNo; day: DayNo; phase: Phase;
  metrics: Metrics; plan?: MonthlyPlan;
  commitments: Commitment[]; ledger: LedgerEntry[];
  decisionHistory: DecisionRecord[]; pendingDecision?: DecisionCard;
  availableAdjustments: AdjustmentOption[];
  monthReviews: MonthReview[];
  internal: unknown;   // engine-private JSON. UI must store it and pass it back untouched.
}
 
/* ---------- RESULTS ---------- */
export interface SeasonResult {
  campaignId: string; runNumber: number; seed: number; setup: ScenarioSetup;
  final: Metrics; monthlyProfit: { month: MonthId; profit: number; cashEnd: number }[];
  score: { total: number; reviews: number; profit: number; popularity: number; goal: number;
           weights: Catalog["scoringWeights"]; cappedByCashCrisis: boolean };
  goalOutcome: { achieved: boolean; headline: string; details: string[] };
  highlights: string[];     // assembled from recorded causes, no free text generation
}
export interface RunSummary { runId: string; savedAtIso?: string; result: SeasonResult }
 
export interface SaveFile {
  format: "rushhour-save"; contractVersion: string; engineVersion: string;
  savedAtIso: string; campaign: CampaignState; history: RunSummary[];
}
 
/* ---------- THE ENGINE INTERFACE (the only thing the UI imports) ---------- */
export type EngineErrorCode = "INVALID_SETUP" | "INVALID_PLAN" | "WRONG_PHASE"
  | "UNKNOWN_CHOICE" | "UNKNOWN_ADJUSTMENT" | "UNSUPPORTED_VERSION" | "CORRUPT_SAVE";
export type Result<T> = { ok: true; value: T } | { ok: false; error: { code: EngineErrorCode; message: string } };
 
export interface AdvanceResult {
  state: CampaignState; snapshots: SceneSnapshot[]; observations: Observation[];
  stoppedBecause: "day_done" | "week_done" | "decision" | "month_review" | "season_complete";
}
 
export interface RushHourEngine {
  readonly contractVersion: string;
  readonly engineVersion: string;
  getCatalog(): Catalog;
  createCampaign(setup: ScenarioSetup): Result<CampaignState>;           // phase: forecast
  getForecast(state: CampaignState): Forecast;
  beginPlanning(state: CampaignState): Result<CampaignState>;            // forecast -> planning
  submitMonthlyPlan(state: CampaignState, plan: MonthlyPlan): Result<CampaignState>; // -> running
  advance(state: CampaignState, req: AdvanceRequest): Result<AdvanceResult>;
  applyAdjustment(state: CampaignState, adjustmentId: string): Result<CampaignState>;
  resolveChoice(state: CampaignState, eventId: string, choiceId: string): Result<CampaignState>;
  continueToNextMonth(state: CampaignState): Result<CampaignState>;      // month_review -> forecast
  getSeasonResult(state: CampaignState): Result<SeasonResult>;           // only when complete
  summarizeRun(state: CampaignState, savedAtIso?: string): Result<RunSummary>;
  restart(state: CampaignState, mode: RestartMode): Result<CampaignState>;
  serialize(state: CampaignState, history: RunSummary[], savedAtIso: string): string; // SaveFile JSON
  deserialize(json: string): Result<{ state: CampaignState; history: RunSummary[] }>;
}