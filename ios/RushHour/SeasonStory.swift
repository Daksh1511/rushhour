import Foundation

struct StoryPlan: Equatable {
    let id: String
    let title: String
    let detail: String
}
struct StoryMonth: Equatable {
    let id: String
    let title: String
    let introduction: String
    let forecast: String
    let outlook: String
    let load: Int
    let risk: String
    let question: String
    let helpReply: String
    let stationsReply: String
    let helpReview: String
    let stationsReview: String
}

/// Versioned authored content. No clock, randomness, renderer state or production balancing.
enum SeasonStory {
    static let version = "little-table-season-1"
    static let prototypeLabel = "Prototype values · authored outcomes"
    static let months: [StoryMonth] = [
        StoryMonth(id: "oct", title: "Opening weekend", introduction: "The sign is up, the tables are set, and Sam is checking the first tickets. Little Table has one small team. Decide how you’ll share the rush.", forecast: "The neighborhood is getting curious.", outlook: "growing", load: 80, risk: "Pickup orders and the first tables will arrive together.", question: "The first takeaway bags are ready, but I’m still matching names to orders. Can you cover pickup while I check the tickets?", helpReply: "Thanks. You hand out the bags; I’ll make sure every order has the right name.", stationsReply: "Okay. I’ll call each name clearly. Keep an eye on the tables while I finish here.", helpReview: "You covered the handoffs while Sam checked tickets. The team has a way to ask for help.", stationsReview: "You kept dining covered while Sam handled pickup. Clear stations gave the opening rush a shape."),
        StoryMonth(id: "nov", title: "The familiar faces", introduction: "A few guests now greet Sam by name. Rain pushes more lunches into takeaway bags, and the same small team has to make room for both regulars and new orders.", forecast: "Rainy lunches bring more takeaway orders.", outlook: "growing", load: 90, risk: "Guests collecting bags may block the entrance.", question: "The pickup line is reaching the door. Can you guide people to their bags while I keep the names in order?", helpReply: "That helps. You keep the doorway clear; I’ll call the next name when the bag is ready.", stationsReply: "I’ll call one name at a time. Please let the seated guests know we haven’t forgotten them.", helpReview: "You guided the pickup line while Sam called names. Regulars could get through the doorway.", stationsReview: "You stayed with the tables while Sam called pickup names one at a time. Both sides of the room had someone watching."),
        StoryMonth(id: "dec", title: "Room for the rush", introduction: "The neighborhood’s winter market brings an unfamiliar crowd. Little Table still has the same tables and the same team. A busy room will test the habits you’ve been building.", forecast: "The winter market brings the busiest lunch yet.", outlook: "peak", load: 110, risk: "Several ready orders may reach pickup at once.", question: "Three bags are ready at once, and the next tickets are coming through. Can you take the handoffs while I check the next batch?", helpReply: "Yes, that gives me room to check. Call me if a name or bag doesn’t match.", stationsReply: "I’ll hand them out in ticket order. Keep the tables informed while I work through this batch.", helpReview: "You took the handoffs while Sam checked the next batch. The team shared the busiest moment instead of guessing who should move.", stationsReview: "You kept dining covered and Sam worked through the bags in ticket order. The rush tested your stations, but everyone knew their job."),
        StoryMonth(id: "jan", title: "A rhythm worth keeping", introduction: "The market is gone and lunch is quieter. A few new faces have become regulars. Sam wants to end the season with a routine the team can explain to anyone who joins next.", forecast: "A quieter room gives you time to settle a routine.", outlook: "slowing", load: 65, risk: "A quiet day can hide an unclear handoff routine.", question: "Before we close, can you run pickup with me once more? I’d like to write down the handoffs while they’re fresh.", helpReply: "Let’s do it. You hand out the bags, I check the names, and we’ll write down when to call for help.", stationsReply: "I’ll write down the pickup steps. You note what the dining room needs so both stations are clear.", helpReview: "You rehearsed the handoffs together and wrote down when to ask for support. Little Table finishes the season with a shared pickup routine.", stationsReview: "Sam recorded pickup and you recorded dining. Little Table finishes the season with clear responsibilities on both sides of the room.")
    ]
    static func month(_ id: String) -> StoryMonth? { months.first { $0.id == id } }
    static func plans(month id: String) -> [StoryPlan] {
        let last = id == "jan"
        return [StoryPlan(id: "support_pickup", title: last ? "Rehearse the handoffs" : "Make room at pickup", detail: "Practice covering pickup before service. Sam can call for a hand while you keep track of the tables."),
                StoryPlan(id: "steady_floor", title: last ? "Write down each station" : "Keep the floor steady", detail: "Start with clear stations. Sam handles pickup and you keep dining covered; you can still step in later.")]
    }
    /// Explicit story flags are derived from recorded decisions, never animation or speculative future choices.
    struct Flags {
        let priorHelpCount: Int
        let lastHelp: Bool?
        init(state: CampaignState) {
            let prior = state.decisionHistory.filter { $0.month != state.month }
            priorHelpCount = prior.filter { $0.choiceId == "help_pickup" }.count
            lastHelp = prior.last.map { $0.choiceId == "help_pickup" }
        }
    }
    static func callback(_ state: CampaignState) -> String {
        let flags = Flags(state: state)
        guard let lastHelp = flags.lastHelp else { return "It’s your first service together. Sam is still learning when to ask you for a hand." }
        if state.month == "jan", flags.priorHelpCount >= 2 { return "We’ve shared pickup a few times now. Let’s make those handoffs easy to repeat." }
        return lastHelp ? "Sharing pickup last month helped me check the orders. Can we use that handoff again?" : "Last month you kept the tables covered while I handled pickup. Today we can keep that split or share the handoffs."
    }
    static func decision(_ state: CampaignState) -> DecisionCard {
        let chapter = month(state.month)!
        return DecisionCard(eventId: "staffing.\(state.month).pickup", templateId: "staffing.pickup", title: chapter.title, body: callback(state) + "\n\n" + chapter.question, urgency: state.month == "dec" ? "urgent" : "important", whyNow: chapter.risk, choices: [
            DecisionChoice(id: "help_pickup", label: state.month == "jan" ? "Rehearse pickup together" : "I’ll help at pickup", detail: "Share the handoffs with Sam; you’ll split your attention with dining.", hints: ["More direct support at pickup", "Dining still needs your attention"], enabled: true),
            DecisionChoice(id: "keep_stations", label: state.month == "jan" ? "Record our separate stations" : "Let’s keep our stations", detail: "Keep dining covered while Sam manages pickup.", hints: ["Clear dining coverage", "Sam handles the pickup handoffs"], enabled: true)])
    }
    static func feedback(month id: String, choice: String) -> String {
        let chapter = month(id)!
        return choice == "help_pickup" ? chapter.helpReply : chapter.stationsReply
    }
    static func review(_ state: CampaignState) -> String {
        let chapter = month(state.month)!
        let help = state.decisionHistory.last?.choiceId == "help_pickup"
        let plannedPickup = state.plan == ScriptedEngine.pickup
        let followThrough: String
        switch (plannedPickup, help) {
        case (true, true): followThrough = "The pickup practice gave you a starting point."
        case (true, false): followThrough = "You practiced pickup, then chose to keep dining covered during the decision."
        case (false, true): followThrough = "You began at separate stations, then stepped in when Sam asked."
        case (false, false): followThrough = "You followed the separate-station plan through the decision."
        }
        return (help ? chapter.helpReview : chapter.stationsReview) + " " + followThrough
    }
    static func ending(_ state: CampaignState) -> GoalOutcome {
        let count = state.decisionHistory.filter { $0.choiceId == "help_pickup" }.count
        let headline = count == 4 ? "A habit of helping" : count == 0 ? "A place for everyone" : "Learning when to step in"
        let detail = count == 4 ? "You joined Sam at every pickup decision. By January, shared handoffs were something you could rehearse together." : count == 0 ? "You kept dining covered at every decision while Sam handled pickup. January gave each station a routine to write down." : "You tried both sharing pickup and holding your stations. Little Table’s first season taught you when to change the plan."
        let closing = state.decisionHistory.last?.choiceId == "help_pickup" ? "You finish by rehearsing pickup together." : "You finish by recording each station’s responsibilities."
        return GoalOutcome(achieved: count >= 2, headline: headline, details: [detail, closing, prototypeLabel + ". The service-goal badge uses the prototype rule: help at least twice."])
    }
}
