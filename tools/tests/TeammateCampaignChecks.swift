import Foundation
@main struct TeammateCampaignChecks {
 @MainActor static func main() async throws {
  let dir = URL(fileURLWithPath: NSTemporaryDirectory()).appendingPathComponent("rushhour-team-check-\(UUID().uuidString)")
  defer { try? FileManager.default.removeItem(at: dir) }
  let url = URL(fileURLWithPath: CommandLine.arguments[1])
  func make() throws -> AppModel { AppModel(source: PreviewCampaignDataSource(), engine: try JavaScriptEngine(bundleURL: url), store: LocalSaveStore(directory: dir), usesTeammateEngine: true) }
  var model = try make(); await model.load(); model.startPreview(); await model.waitForSave()
  func valid(_ m: AppModel) { precondition(m.saveIssue == nil, "Save issue: \(String(describing:m.saveIssue)) at \(String(describing:m.path.last))"); precondition(m.commandError == nil, "Command issue: \(String(describing:m.commandError))") }
  valid(model)
  var decisions=0; var steps=0
  while model.campaign?.phase != "complete" && steps < 100 {
   steps += 1
   let route = model.path.last
   switch route {
   case .scenario: model.open(.forecast)
   case .forecast: model.open(.planning)
   case .planning: model.selectPlan("steady_floor"); await model.waitForSave(); model.open(.service)
   case .service: model.open(.decision)
   case .decision: guard let choice = model.campaign?.pendingDecision?.choices.first(where: {$0.enabled}) else { fatalError("no choice") }; model.selectChoice(choice.id); await model.waitForSave(); model.open(.feedback); decisions += 1
   case .feedback: model.open(.review)
   case .review: model.open(model.campaign?.month == "jan" ? .results : .scenario)
   default: fatalError("bad route \(String(describing:route))")
   }
   await model.waitForSave(); valid(model)
   let reopened = try make(); await reopened.load(); valid(reopened)
   precondition(reopened.campaign == model.campaign && reopened.path == model.path, "reopen mismatch at \(String(describing:route))")
   model = reopened
  }
  precondition(model.campaign?.phase == "complete" && model.campaign?.monthReviews.count == 4 && decisions > 4)
  precondition(model.history.count == 1 && model.earlierMonths == ["oct", "nov", "dec"])
  model.restartEarlierMonth("nov"); await model.waitForSave(); valid(model)
  precondition(model.campaign?.month == "nov" && model.campaign?.phase == "forecast" && model.campaign?.monthReviews.count == 1 && model.history.count == 1)
  let reopened = try make(); await reopened.load(); valid(reopened)
  precondition(reopened.campaign == model.campaign && reopened.history.count == 1)
  model.changeSituation("sup_unreliable"); await model.waitForSave(); valid(model)
  precondition(model.campaign?.month == "oct" && model.campaign?.setup.situationId == "sup_unreliable" && model.history.count == 1)
  let switched = try make(); await switched.load(); valid(switched)
  precondition(switched.campaign == model.campaign && switched.history.count == 1)
  // Regression: the engine can change staffing or promotion after a decision.
  // Those changes must save and reload without weakening the scripted-engine check.
  for choiceID in ["choice_0", "choice_1"] {
   let testDir = URL(fileURLWithPath: NSTemporaryDirectory()).appendingPathComponent("rushhour-plan-change-\(UUID().uuidString)")
   defer { try? FileManager.default.removeItem(at: testDir) }
   func makeScenario() throws -> AppModel { AppModel(source: PreviewCampaignDataSource(), engine: try JavaScriptEngine(bundleURL: url, scenarioFirst: false), store: LocalSaveStore(directory: testDir), usesTeammateEngine: true) }
   let scenario = try makeScenario(); await scenario.load(); scenario.selectedSituationID = "sup_unreliable"; scenario.startPreview(); await scenario.waitForSave()
   scenario.open(.forecast); await scenario.waitForSave(); scenario.open(.planning); await scenario.waitForSave()
   scenario.selectPlan("support_pickup"); await scenario.waitForSave(); scenario.open(.service); await scenario.waitForSave()
   scenario.open(.decision); await scenario.waitForSave()
   guard let first = scenario.campaign?.pendingDecision?.choices.first(where: { $0.enabled }) else { fatalError("missing initial decision") }
   scenario.selectChoice(first.id); await scenario.waitForSave(); scenario.open(.feedback); await scenario.waitForSave()
   scenario.open(.review); await scenario.waitForSave(); valid(scenario)
   precondition(scenario.campaign?.pendingDecision?.templateId == "weekday_slump", "expected weekday slump")
   scenario.selectChoice(choiceID); await scenario.waitForSave(); scenario.open(.feedback); await scenario.waitForSave(); valid(scenario)
   precondition(scenario.campaign?.plan != ScriptedEngine.pickup, "decision should alter the active plan")
   let reloaded = try makeScenario(); await reloaded.load(); valid(reloaded)
   precondition(reloaded.campaign == scenario.campaign && reloaded.path == scenario.path, "modified plan must reload")
   reloaded.open(.review); await reloaded.waitForSave(); valid(reloaded)
  }
  print("PASS: both plan-changing weekday choices save, reload and continue")
  print("PASS: teammate season with \(decisions) decisions, reload after every screen, history and November restart")
 }
}
