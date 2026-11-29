import Foundation
@main struct AdapterChecks {
 static func main() throws {
  let engine = try JavaScriptEngine(bundleURL:URL(fileURLWithPath:CommandLine.arguments[1]))
  let catalog = engine.getCatalog(); precondition(catalog.situations.count==15)
  let plan=MonthlyPlan(purchasing:"standard",backupSupplier:false,staffingHours:3,training:false,priceAdjustPct:0,promotion:"none",promotionBudget:0,cashReserve:0)
  var decisionCount=0
  for situation in catalog.situations {
   let setup=ScenarioSetup(contractVersion:"1.0.0",situationId:situation.id,challenge:situation.challenge,cuisineLabel:"Neighborhood food",goal:"service_quality",constraint:"staff",volatility:"steady",skin:"small_restaurant",seed:42)
   var state=try engine.createCampaign(setup:setup).get(); var steps=0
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
   _=try engine.getSeasonResult(state:state).get()
  }
  print("PASS: 15 JavaScriptCore adapter campaigns; \(decisionCount) decisions and per-phase save round trips")
 }
}
