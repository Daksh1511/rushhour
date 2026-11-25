import Foundation

/// Stable runtime IDs, matching the curated native conversion manifest.
enum RestaurantCharacter: String, CaseIterable {
    case sam
    case customerA = "customer-a"
    case customerB = "customer-b"

    var title: String {
        switch self { case .sam: "Sam"; case .customerA: "Customer A"; case .customerB: "Customer B" }
    }
    func asset(for motion: PreviewMotion) -> String { "\(rawValue)-\(motion.rawValue)" }
}

enum RestaurantAssets {
    static let furniture = ["table", "chair", "counter", "plant"]
    static let food = ["burger", "fries", "pizza", "plate", "bag", "frappe"]
    static var requiredFiles: [String] {
        RestaurantCharacter.allCases.flatMap { character in PreviewMotion.allCases.map { character.asset(for: $0) } }
            + furniture + food
    }
}
