import Foundation

struct SaveCandidates: Sendable {
    let primary: Data?
    let backup: Data?
}

enum SaveProblem: Error, Equatable {
    case unavailable, changedElsewhere, invalid, unsupported
    var message: String {
        switch self {
        case .unavailable: "Your progress couldn’t be saved or opened on this device. Try again when storage is available."
        case .changedElsewhere: "The saved season changed while it was open. Reopen the app to load it safely."
        case .invalid: "This save couldn’t be read safely. Your original files have been kept."
        case .unsupported: "This save belongs to a different app or story version. Your original files have been kept."
        }
    }
}

enum SaveBoundary: String, Sendable { case temporaryWritten, beforePrimaryReplace, primaryReplaced }

/// One actor serializes disk access. The model must validate data before authorizing writes.
actor LocalSaveStore {
    let directory: URL
    private var lastGood: Data?
    private var observed: SaveCandidates?
    private var authorized = false
    private let boundary: (@Sendable (SaveBoundary) throws -> Void)?
    private let fm = FileManager.default
    init(directory: URL, boundary: (@Sendable (SaveBoundary) throws -> Void)? = nil) {
        self.directory = directory; self.boundary = boundary
    }
    private var primaryURL: URL { directory.appendingPathComponent("current.json") }
    private var backupURL: URL { directory.appendingPathComponent("backup.json") }

    private func read(_ url: URL) throws -> Data? {
        do { return try Data(contentsOf: url) }
        catch let error as NSError where error.domain == NSCocoaErrorDomain && error.code == NSFileReadNoSuchFileError { return nil }
        catch { throw SaveProblem.unavailable }
    }
    func load() throws -> SaveCandidates {
        authorized = false
        do { try fm.createDirectory(at: directory, withIntermediateDirectories: true) }
        catch { throw SaveProblem.unavailable }
        let candidates = try SaveCandidates(primary: read(primaryURL), backup: read(backupURL))
        observed = candidates
        return candidates
    }
    func quarantineInvalidBackup() throws {
        guard let observed, let backup = observed.backup,
              try read(primaryURL) == observed.primary, try read(backupURL) == backup else { throw SaveProblem.changedElsewhere }
        do {
            let preserved = directory.appendingPathComponent("recovered-backup-\(UUID().uuidString).json")
            try fm.moveItem(at: backupURL, to: preserved)
            guard try Data(contentsOf: preserved) == backup else { throw SaveProblem.unavailable }
            self.observed = SaveCandidates(primary: observed.primary, backup: nil)
        } catch { throw (error as? SaveProblem) ?? SaveProblem.unavailable }
    }
    func authorize(validatedPrimary: Data?) throws {
        guard let observed, observed.primary == validatedPrimary,
              try read(primaryURL) == validatedPrimary else { throw SaveProblem.changedElsewhere }
        // A missing primary with a backup is a recovery case, not a new installation.
        guard validatedPrimary != nil || observed.backup == nil else { throw SaveProblem.invalid }
        lastGood = validatedPrimary; authorized = true
    }
    func commit(_ data: Data) throws {
        guard authorized else { throw SaveProblem.invalid }
        guard try read(primaryURL) == lastGood else { throw SaveProblem.changedElsewhere }
        if data == lastGood { return }
        do {
            if let lastGood { try install(lastGood, at: backupURL, primary: false) }
            try install(data, at: primaryURL, primary: true)
            lastGood = data
        } catch {
            // Replacement may have finished before a late error/acknowledgement failure.
            if (try? read(primaryURL)) == data { lastGood = data; return }
            throw (error as? SaveProblem) ?? SaveProblem.unavailable
        }
    }
    func recover(validatedBackup data: Data) throws {
        guard let observed, observed.backup == data,
              try read(primaryURL) == observed.primary,
              try read(backupURL) == observed.backup else { throw SaveProblem.changedElsewhere }
        do {
            if let original = observed.primary {
                let preserved = directory.appendingPathComponent("recovered-original-\(UUID().uuidString).json")
                try original.write(to: preserved, options: .withoutOverwriting)
                guard try Data(contentsOf: preserved) == original else { throw SaveProblem.unavailable }
            }
            try install(data, at: primaryURL, primary: true)
            lastGood = data; authorized = true
        } catch { throw (error as? SaveProblem) ?? SaveProblem.unavailable }
    }
    private func install(_ data: Data, at destination: URL, primary: Bool) throws {
        let temporary = directory.appendingPathComponent(".pending-\(UUID().uuidString).json")
        defer { try? fm.removeItem(at: temporary) }
        try data.write(to: temporary, options: .withoutOverwriting)
        let handle = try FileHandle(forWritingTo: temporary)
        defer { try? handle.close() }
        try handle.synchronize()
        guard try Data(contentsOf: temporary) == data else { throw SaveProblem.unavailable }
        if primary { try boundary?(.temporaryWritten); try boundary?(.beforePrimaryReplace) }
        if fm.fileExists(atPath: destination.path) {
            _ = try fm.replaceItemAt(destination, withItemAt: temporary)
        } else {
            try fm.moveItem(at: temporary, to: destination)
        }
        guard try Data(contentsOf: destination) == data else { throw SaveProblem.unavailable }
        if primary { try boundary?(.primaryReplaced) }
    }
}
