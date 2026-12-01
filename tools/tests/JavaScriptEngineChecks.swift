import Foundation
@main struct AdapterChecks {
 static func main() throws {
  let engine = try JavaScriptEngine(bundleURL:URL(fileURLWithPath:CommandLine.arguments[1]))
  let catalog = engine.getCatalog(); precondition(catalog.situations.count==15)
  let plan=MonthlyPlan(purchasing:"standard",backupSupplier:false,staffingHours:3,training:false,priceAdjustPct:0,promotion:"none",promotionBudget:0,cashReserve:0)
  var decisionCount=0
  var objectives = Set<String>(); var openingCash = Set<Int>(); var openingRatings = Set<Double>()
  for situation in catalog.situations {
   let setup=ScenarioSetup(contractVersion:"1.0.0",situationId:situation.id,challenge:situation.challenge,cuisineLabel:"Neighborhood food",goal:"service_quality",constraint:"staff",volatility:"steady",skin:"small_restaurant",seed:42)
   var state=try engine.createCampaign(setup:setup).get(); var steps=0
   let mission = try engine.getMissionProgress(state: state)
   objectives.insert(mission.title); openingCash.insert(state.metrics.cash); openingRatings.insert(state.metrics.reviews)
   precondition(situation.objectiveTitle == mission.title && !mission.criteria.isEmpty, "scenario mission must match catalog")
   while state.phase != "complete" && steps < 200 {
    steps += 1
    switch state.phase {
    case "forecast": _=try engine.getForecast(state:state); state=try engine.beginPlanning(state:state).get()
    case "planning": state=try engine.submitMonthlyPlan(state:state,plan:plan).get()
    case "running": state=try engine.advance(state:state,until:"next_stop").get().state
    case "awaiting_choice": guard let card=state.pendingDecision,let choice=card.choices.first(where:{$0.enabled}) else { fatalError("missing choice") };state=try engine.resolveChoice(state:state,eventId:card.eventId,choiceId:choice.id).get();decisionCount += 1
    case "month_review": state=try engine.continueToNextMonth(state:state).get()
    default: fatalError("unknown phase")
    }
    let saved=try engine.serialize(state:state,history:[],savedAtIso:"2026-11-29T00:00:00Z")
    let restored = try engine.deserialize(json:saved).get(); precondition(restored.state == state)
   }
   precondition(state.phase=="complete" && state.monthReviews.count==4)
   let result=try engine.getSeasonResult(state:state).get()
   let assessment=try engine.getSeasonAssessment(state:state).get()
   precondition(!assessment.headline.isEmpty && !assessment.missionLabel.isEmpty && !assessment.mission.criteria.isEmpty)
   precondition(assessment.mission.criteria.allSatisfy { !$0.display.isEmpty && !$0.meaning.isEmpty && !$0.action.isEmpty && $0.met != nil })
   guard let scoring=assessment.score else { fatalError("completed season missing scoring") }
   precondition(scoring.displayScore == Int(result.score.total.rounded()))
   precondition(abs(scoring.parts.reduce(0) { $0 + $1.points } - scoring.capDeduction - result.score.total) < 0.001, "score parts must explain total")
  }
  precondition(objectives.count == 15 && openingCash.count > 1 && openingRatings.count > 1, "scenario setup must vary")
  let supplier = catalog.situations.first { $0.id == "sup_unreliable" }!
  let setup = ScenarioSetup(contractVersion: "1.0.0", situationId: supplier.id, challenge: supplier.challenge, cuisineLabel: "Neighborhood food", goal: "service_quality", constraint: "staff", volatility: "steady", skin: "small_restaurant", seed: nil)
  var state = try engine.createCampaign(setup: setup).get()
  let progress = try engine.getMissionProgress(state: state)
  precondition(progress.daysCompleted == 0 && !progress.criteria.isEmpty)
  let brief = try engine.getBriefing(state: state)
  precondition(!brief.body.isEmpty && !brief.mission.isEmpty && !brief.startingCondition.isEmpty && !brief.watch.isEmpty)
  state = try engine.beginPlanning(state: state).get(); state = try engine.submitMonthlyPlan(state: state, plan: plan).get()
  state = try engine.advance(state: state, until: "next_stop").get().state
  guard let card = state.pendingDecision, let choice = card.choices.first(where: { $0.enabled }) else { fatalError("missing decision") }
  precondition(!card.whyNow.isEmpty && !choice.detail.isEmpty && !choice.hints.isEmpty)
  let original = state; let preview = try engine.previewChoice(state: state, choiceId: choice.id).get()
  precondition(!preview.summary.isEmpty && !preview.assumptions.isEmpty && state == original)
  let resolved = try engine.resolveChoice(state: state, eventId: card.eventId, choiceId: choice.id).get()
  precondition(resolved.decisionHistory.last?.resultSummary == preview.summary, "preview must match actual immediate receipt")
  print("PASS: briefing, decision context and hints, read-only preview and matching feedback")
  print("PASS: 15 JavaScriptCore adapter campaigns; \(decisionCount) decisions and per-phase save round trips")
 }
}
