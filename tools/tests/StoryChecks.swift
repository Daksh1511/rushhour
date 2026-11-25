import Foundation

enum StoryChecks {
    static func validateCatalog() {
        precondition(SeasonStory.months.map(\.id) == ScriptedEngine.months)
        precondition(Set(SeasonStory.months.map(\.title)).count == 4)
        for chapter in SeasonStory.months {
            for text in [chapter.title, chapter.introduction, chapter.forecast, chapter.risk, chapter.question, chapter.helpReply, chapter.stationsReply, chapter.helpReview, chapter.stationsReview] {
                precondition(!text.isEmpty && text.count <= 340, "Empty or oversized story field")
            }
            let plans = SeasonStory.plans(month: chapter.id)
            precondition(plans.count == 2 && Set(plans.map(\.id)).count == 2)
            precondition(plans.allSatisfy { ScriptedEngine.plan(for: $0.id) != nil && !$0.title.isEmpty && !$0.detail.isEmpty })
        }
        precondition(SeasonStory.month("unknown") == nil)
    }
    static func validateChapter(_ s: CampaignState) {
        let forecast = ScriptedEngine().getForecast(state: s)
        precondition(forecast.month == s.month && !forecast.knownEvents.isEmpty && !forecast.risks.isEmpty)
        let prior = s.decisionHistory.filter { $0.month != s.month }
        let callback = SeasonStory.callback(s)
        let flags = SeasonStory.Flags(state: s)
        precondition(flags.priorHelpCount == prior.filter { $0.choiceId == "help_pickup" }.count)
        if prior.isEmpty { precondition(callback.contains("first service")) }
        else if s.month == "jan" && flags.priorHelpCount >= 2 { precondition(callback.contains("a few times")) }
        else if prior.last!.choiceId == "help_pickup" { precondition(callback.contains("Sharing pickup last month")) }
        else { precondition(callback.contains("you kept the tables covered")) }
    }
    static func validateDecision(_ s: CampaignState) {
        let card = s.pendingDecision!
        precondition(card.eventId == "staffing.\(s.month).pickup" && card.templateId == "staffing.pickup")
        precondition(card.body.count < 600 && card.choices.count == 2)
        precondition(card.choices.map(\.id) == ["help_pickup", "keep_stations"])
        for choice in card.choices {
            precondition(choice.enabled && choice.label.count < 40 && choice.detail.count < 150 && !choice.hints.isEmpty)
            precondition(!SeasonStory.feedback(month: s.month, choice: choice.id).isEmpty)
        }
    }
    static func validateReview(_ s: CampaignState) {
        let review = s.monthReviews.last!
        let choice = s.decisionHistory.last!
        precondition(choice.resultSummary == SeasonStory.feedback(month: s.month, choice: choice.choiceId))
        precondition(review.explanations[0].summary.contains(SeasonStory.prototypeLabel))
        let text = SeasonStory.review(s)
        let pickup = s.plan == ScriptedEngine.pickup
        let help = choice.choiceId == "help_pickup"
        if pickup && !help { precondition(text.contains("practiced pickup, then chose")) }
        if !pickup && help { precondition(text.contains("began at separate stations, then stepped in")) }
        if s.phase == "complete" {
            let count = s.decisionHistory.filter { $0.choiceId == "help_pickup" }.count
            let result = try! ScriptedEngine().getSeasonResult(state: s).get()
            precondition(result.goalOutcome.headline == (count == 4 ? "A habit of helping" : count == 0 ? "A place for everyone" : "Learning when to step in"))
            precondition(result.goalOutcome.details.last!.contains(SeasonStory.prototypeLabel))
        }
    }
    static func reviewTranscript(_ s: CampaignState, bits: Int) {
        print("\nPATH \(bits)")
        for (i, chapter) in SeasonStory.months.enumerated() {
            var context = s; context.month = chapter.id; context.decisionHistory = Array(s.decisionHistory.prefix(i))
            print("\(chapter.id): \(chapter.introduction)\nCallback: \(SeasonStory.callback(context))\nSam: \(chapter.question)")
            print("Plan: \(SeasonStory.plans(month: chapter.id)[bits & (1 << (i*2)) == 0 ? 0 : 1].title)")
            print("Choice: \(s.decisionHistory[i].choiceLabel)\nSam replies: \(s.decisionHistory[i].resultSummary)\nReview: \(s.monthReviews[i].explanations[0].summary)")
        }
        print("Ending: \(SeasonStory.ending(s).headline)\n\(SeasonStory.ending(s).details.joined(separator: " "))")
    }
}
