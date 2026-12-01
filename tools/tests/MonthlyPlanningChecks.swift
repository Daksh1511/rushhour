import Foundation
@main struct MonthlyPlanningChecks {
 @MainActor static func main() async throws {
  let url=URL(fileURLWithPath:CommandLine.arguments[1])
  let dir=URL(fileURLWithPath:NSTemporaryDirectory()).appendingPathComponent("rushhour-plan-\(UUID().uuidString)")
  defer { try? FileManager.default.removeItem(at:dir) }
  func make(_ folder:URL) throws -> AppModel { AppModel(source:PreviewCampaignDataSource(),engine:try JavaScriptEngine(bundleURL:url),store:LocalSaveStore(directory:folder),usesTeammateEngine:true) }
  let m=try make(dir); await m.load();m.startPreview();await m.waitForSave();m.open(.forecast);await m.waitForSave();m.open(.planning);await m.waitForSave()
  guard let original=m.campaign,case .success(let first)=m.planPreview else { fatalError("missing initial preview") }
  precondition(m.draftPlan == ScriptedEngine.floor && m.canSubmitPlan && first.monthlyRent > 0 && first.otherFixedCosts > 0)
  m.updatePlan { $0.staffingHours=4; $0.purchasing="stock_up"; $0.training=true; $0.priceAdjustPct=5; $0.promotion="local_ads"; $0.promotionBudget=500; $0.cashReserve=1000 }
  await m.waitForSave();precondition(m.saveIssue == nil && m.campaign == original)
  guard case .success(let next)=m.planPreview else { fatalError("custom preview failed") }
  precondition(next.upfrontCost > first.upfrontCost && next.estimatedMonthlyWages > first.estimatedMonthlyWages && next.weeks[0].capacityMeals > first.weeks[0].capacityMeals)
  let expected=m.draftPlan;let resumed=try make(dir);await resumed.load();precondition(resumed.saveIssue == nil && resumed.draftPlan == expected && resumed.campaign == original)
  resumed.open(.service);await resumed.waitForSave();precondition(resumed.saveIssue == nil && resumed.campaign?.plan == expected)
  let service=try make(dir);await service.load();precondition(service.saveIssue == nil && service.campaign?.plan == expected)
  service.open(.decision);await service.waitForSave();precondition(service.saveIssue == nil)
  let after=try make(dir);await after.load();precondition(after.saveIssue == nil && after.campaign == service.campaign)
  let invalidDir=URL(fileURLWithPath:NSTemporaryDirectory()).appendingPathComponent("rushhour-plan-invalid-\(UUID().uuidString)")
  defer { try? FileManager.default.removeItem(at:invalidDir) }
  let bad=try make(invalidDir);await bad.load();bad.startPreview();await bad.waitForSave();bad.open(.forecast);await bad.waitForSave();bad.open(.planning);await bad.waitForSave()
  let before=bad.campaign!;bad.updatePlan { $0.cashReserve = before.metrics.cash; $0.training = true };await bad.waitForSave()
  precondition(bad.saveIssue == nil && !bad.canSubmitPlan && bad.campaign == before)
  bad.open(.service);precondition(bad.campaign == before && bad.path.last == .planning)
  let badReload=try make(invalidDir);await badReload.load();precondition(badReload.saveIssue == nil && !badReload.canSubmitPlan && badReload.draftPlan == bad.draftPlan)
  // Simulate an old archive that has no saved draft and no preset selected.
  let legacyDir=URL(fileURLWithPath:NSTemporaryDirectory()).appendingPathComponent("rushhour-plan-legacy-\(UUID().uuidString)")
  defer { try? FileManager.default.removeItem(at:legacyDir) }
  try FileManager.default.createDirectory(at:legacyDir,withIntermediateDirectories:true)
  var archive=try JSONSerialization.jsonObject(with:Data(contentsOf:invalidDir.appendingPathComponent("current.json"))) as! [String:Any]
  var session=archive["session"] as! [String:Any];session.removeValue(forKey:"draftPlan");session.removeValue(forKey:"selectedPlanID");archive["session"]=session
  try JSONSerialization.data(withJSONObject:archive).write(to:legacyDir.appendingPathComponent("current.json"))
  let legacy=try make(legacyDir);await legacy.load();precondition(legacy.saveIssue == nil && legacy.draftPlan == ScriptedEngine.floor && legacy.canSubmitPlan)
  print("PASS: dynamic estimates, no-spend preview, custom plan submission, reload, invalid plan recovery and legacy drafts")
 }
}
