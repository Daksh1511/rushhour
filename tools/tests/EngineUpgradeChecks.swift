import Foundation
@main struct EngineUpgradeChecks {
 @MainActor static func main() async throws {
  let oldURL=URL(fileURLWithPath:CommandLine.arguments[1]), newURL=URL(fileURLWithPath:CommandLine.arguments[2])
  let dir=URL(fileURLWithPath:NSTemporaryDirectory()).appendingPathComponent("rushhour-v101-upgrade-\(UUID().uuidString)")
  defer { try? FileManager.default.removeItem(at:dir) }
  func make(_ url:URL) throws -> AppModel { AppModel(source:PreviewCampaignDataSource(),engine:try JavaScriptEngine(bundleURL:url),store:LocalSaveStore(directory:dir),usesTeammateEngine:true) }
  let old=try make(oldURL);await old.load();old.selectedSituationID="sup_unreliable";old.startPreview();await old.waitForSave()
  func verify() async throws {
   precondition(old.saveIssue == nil && old.commandError == nil,"old save failed")
   let upgraded=try make(newURL);await upgraded.load()
   precondition(upgraded.saveIssue == nil,"new engine rejected a v1.0.0 save: \(String(describing:upgraded.saveIssue)); path \(old.path)")
   precondition(upgraded.campaign == old.campaign && upgraded.path == old.path && upgraded.history == old.history,"upgrade changed old progress")
  }
  var count=0;while old.campaign?.phase != "complete" && count < 150 {
   try await verify(); count+=1
   switch old.path.last {
   case .scenario:old.open(.forecast)
   case .forecast:old.open(.planning)
   case .planning:old.selectPlan("support_pickup");await old.waitForSave();old.open(.service)
   case .service:old.open(.decision)
   case .decision:guard let choice=old.campaign?.pendingDecision?.choices.first(where:{$0.enabled}) else {fatalError("no choice")};old.selectChoice(choice.id);await old.waitForSave();old.open(.feedback)
   case .feedback:old.open(.review)
   case .review:old.open(old.campaign?.month == "jan" ? .results : .scenario)
   default:fatalError("unexpected route")
   }
   await old.waitForSave()
  }
  try await verify();precondition(old.history.count == 1 && old.campaign?.phase == "complete")
  let upgraded=try make(newURL);await upgraded.load();upgraded.restartEarlierMonth("nov");await upgraded.waitForSave();precondition(upgraded.saveIssue == nil && upgraded.campaign?.month == "nov" && upgraded.history.count == 1)
  let again=try make(newURL);await again.load();precondition(again.saveIssue == nil && again.campaign == upgraded.campaign && again.history.count == 1)
  print("PASS: v1.0.0 saves upgraded at \(count) screens including completed history and earlier-month restart")
 }
}
