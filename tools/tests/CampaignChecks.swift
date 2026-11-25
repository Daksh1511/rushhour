import Foundation

@main struct CampaignChecks {
    @MainActor static func main() async throws {
        let model = AppModel(source: PreviewCampaignDataSource(), engine: ScriptedEngine())
        await model.load(); model.startPreview()
        for month in ScriptedEngine.months {
            precondition(model.campaign?.month == month && model.campaign?.phase == "forecast")
            model.open(.forecast); model.open(.planning)
            model.open(.service); precondition(model.path.last == .planning)
            model.selectPlan("invalid"); precondition(model.selectedPlanID == nil)
            model.selectPlan("steady_floor"); model.open(.service)
            model.path.removeLast(); precondition(model.campaign?.phase == "planning")
            model.selectPlan("support_pickup"); model.open(.service); model.open(.service)
            precondition(model.campaign?.phase == "running")
            model.open(.decision); model.open(.feedback); precondition(model.path.last == .decision)
            model.selectChoice("help_pickup"); model.path.removeLast()
            precondition(model.campaign?.pendingDecision == nil && model.campaign?.phase == "running")
            model.open(.decision); model.selectChoice("help_pickup"); model.open(.feedback)
            let committed = model.campaign!; model.open(.feedback); model.open(.planning)
            precondition(model.campaign == committed && model.path == [.feedback])
            model.returnHome(); model.startPreview(); precondition(model.path == [.feedback] && model.campaign == committed)
            model.open(.review); let reviewed = model.campaign!; model.open(.review)
            precondition(model.campaign == reviewed)
            if month != "jan" { model.open(.scenario); model.open(.scenario); precondition(model.selectedPlanID == nil && model.selectedChoiceID == nil) }
        }
        model.open(.results); precondition(model.seasonResult?.final.cash == 5480)
        precondition(model.campaign?.decisionHistory.count == 4 && model.campaign?.monthReviews.count == 4)
        model.newSeason(); precondition(model.campaign?.month == "oct" && model.campaign?.decisionHistory.isEmpty == true)
        let failed = AppModel(source: PreviewCampaignDataSource(fixture: "fail-once"), engine: ScriptedEngine())
        await failed.load(); precondition(failed.loadState == .failed)
        await failed.load(retry: true); precondition(failed.loadState == .ready)
        let empty = AppModel(source: PreviewCampaignDataSource(fixture: "empty"), engine: ScriptedEngine())
        await empty.load(); empty.startPreview(); precondition(empty.campaign == nil && empty.path.isEmpty)
        print("PASS: four-month UI model lifecycle, disabled actions, Back rollback, duplicate commands, home/resume, fresh season and loading recovery")
    }
}
