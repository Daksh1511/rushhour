import Foundation
import AVFoundation
import AppKit

struct Segments: Decodable { let segments: [Segment] }
struct Segment: Decodable { let name: String; let start: Double; let duration: Double }

@main struct ExportDemo {
    static func main() async throws {
        let args = CommandLine.arguments
        let asset = AVURLAsset(url: URL(fileURLWithPath: args[1]))
        let segments = try JSONDecoder().decode(Segments.self, from: Data(contentsOf: URL(fileURLWithPath: args[2]))).segments
        guard let source = try await asset.loadTracks(withMediaType: .video).first else { fatalError("Missing video") }
        let sourceDuration = try await asset.load(.duration).seconds
        let size = try await source.load(.naturalSize)
        let composition = AVMutableComposition()
        let track = composition.addMutableTrack(withMediaType: .video, preferredTrackID: kCMPersistentTrackID_Invalid)!
        var cursor = CMTime.zero
        for segment in segments {
            guard segment.start >= 0, segment.start + segment.duration <= sourceDuration else { fatalError("Invalid segment \(segment.name)") }
            try track.insertTimeRange(CMTimeRange(start: CMTime(seconds: segment.start, preferredTimescale: 600), duration: CMTime(seconds: segment.duration, preferredTimescale: 600)), of: source, at: cursor)
            cursor = cursor + CMTime(seconds: segment.duration, preferredTimescale: 600)
        }
        let target = CGSize(width: 720, height: (720 * size.height / size.width / 2).rounded() * 2)
        let video = AVMutableVideoComposition()
        video.renderSize = target; video.frameDuration = CMTime(value: 1, timescale: 30)
        let instruction = AVMutableVideoCompositionInstruction(); instruction.timeRange = CMTimeRange(start: .zero, duration: cursor)
        let layer = AVMutableVideoCompositionLayerInstruction(assetTrack: track)
        layer.setTransform(CGAffineTransform(scaleX: target.width / size.width, y: target.height / size.height), at: .zero)
        instruction.layerInstructions = [layer]; video.instructions = [instruction]
        let parent = CALayer(); parent.frame = CGRect(origin: .zero, size: target)
        let videoLayer = CALayer(); videoLayer.frame = parent.bounds; parent.addSublayer(videoLayer)
        let closing = CALayer(); closing.frame = parent.bounds
        closing.backgroundColor = NSColor(calibratedRed: 1, green: 0.97, blue: 0.91, alpha: 1).cgColor
        closing.opacity = 0
        // Rasterize AppKit text before export; attributed CATextLayer text can export blank.
        let bitmap = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(target.width), pixelsHigh: Int(target.height), bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: bitmap)
        NSColor(calibratedRed: 1, green: 0.97, blue: 0.91, alpha: 1).setFill()
        parent.bounds.fill()
        let paragraph = NSMutableParagraphStyle(); paragraph.alignment = .center; paragraph.lineSpacing = 12
        let title = NSAttributedString(string: "RUSHHOUR\nPrototype demo\n\nOne restaurant · October–January\nAuthored outcomes\nLocal saves · demo uses temporary data\n\nRecorded in the iPhone simulator", attributes: [.font: NSFont.systemFont(ofSize: 34, weight: .semibold), .foregroundColor: NSColor(calibratedRed: 0.25, green: 0.18, blue: 0.14, alpha: 1), .paragraphStyle: paragraph])
        title.draw(in: CGRect(x: 50, y: target.height / 2 - 270, width: target.width - 100, height: 540))
        NSGraphicsContext.restoreGraphicsState()
        closing.contents = bitmap.cgImage
        parent.addSublayer(closing)
        let show = CABasicAnimation(keyPath: "opacity"); show.fromValue = 1; show.toValue = 1
        show.beginTime = AVCoreAnimationBeginTimeAtZero + cursor.seconds - 4; show.duration = 4
        show.isRemovedOnCompletion = false; show.fillMode = .forwards; closing.add(show, forKey: "closing")
        video.animationTool = AVVideoCompositionCoreAnimationTool(postProcessingAsVideoLayer: videoLayer, in: parent)
        guard let exporter = AVAssetExportSession(asset: composition, presetName: AVAssetExportPresetHighestQuality) else { fatalError("No exporter") }
        exporter.videoComposition = video; exporter.shouldOptimizeForNetworkUse = true
        let output = URL(fileURLWithPath: args[3])
        try await exporter.export(to: output, as: .mp4)
        let finalAsset = AVURLAsset(url: output)
        let duration = try await finalAsset.load(.duration).seconds
        let bytes = try FileManager.default.attributesOfItem(atPath: output.path)[.size] as! Int
        let exportedTrack = try await finalAsset.loadTracks(withMediaType: .video).first!
        let exportedSize = try await exportedTrack.load(.naturalSize)
        let frameRate = try await exportedTrack.load(.nominalFrameRate)
        let audioTracks = try await finalAsset.loadTracks(withMediaType: .audio)
        guard abs(duration - cursor.seconds) < 0.1, audioTracks.isEmpty else { fatalError("Unexpected export duration/audio") }
        let metadata: [String: Any] = ["duration_seconds": duration, "width": exportedSize.width, "height": exportedSize.height, "fps": frameRate, "bytes": bytes, "audio": "none", "segments": segments.map { ["name": $0.name, "duration": $0.duration] }]
        let data = try JSONSerialization.data(withJSONObject: metadata, options: [.prettyPrinted, .sortedKeys])
        try data.write(to: URL(fileURLWithPath: args[4]))
        // Actual exported frames for visual QA and a shareable poster.
        let generator = AVAssetImageGenerator(asset: finalAsset)
        generator.appliesPreferredTrackTransform = true
        generator.requestedTimeToleranceBefore = .zero; generator.requestedTimeToleranceAfter = .zero
        for (index, time) in [2.0, 20.0, 35.0, 43.0, 66.0, 72.0, 23.0].enumerated() {
            let frame = try await generator.image(at: CMTime(seconds: time, preferredTimescale: 600)).image
            let rep = NSBitmapImageRep(cgImage: frame)
            try rep.representation(using: .png, properties: [:])!.write(to: output.deletingLastPathComponent().appendingPathComponent("review-\(index).png"))
        }
        var elapsed = 0.0
        var midpointFrames: [CGImage] = []
        for segment in segments {
            let frame = try await generator.image(at: CMTime(seconds: elapsed + segment.duration / 2, preferredTimescale: 600)).image
            midpointFrames.append(frame)
            elapsed += segment.duration
        }
        // Small numbered sheets allow inspection of every retained section without huge previews.
        for page in 0..<3 {
            let sheet = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: 720, pixelsHigh: 1080, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
            NSGraphicsContext.saveGraphicsState(); NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: sheet)
            NSColor.white.setFill(); CGRect(x: 0, y: 0, width: 720, height: 1080).fill()
            for slot in 0..<6 {
                let index = page * 6 + slot
                guard index < midpointFrames.count else { continue }
                let rect = CGRect(x: (slot % 3) * 240, y: (1 - slot / 3) * 540 + 20, width: 240, height: 520)
                NSImage(cgImage: midpointFrames[index], size: target).draw(in: rect)
                ("\(index + 1). \(segments[index].name)" as NSString).draw(at: CGPoint(x: rect.minX + 5, y: rect.minY - 18), withAttributes: [.font: NSFont.systemFont(ofSize: 12), .foregroundColor: NSColor.black])
            }
            NSGraphicsContext.restoreGraphicsState()
            try sheet.representation(using: .png, properties: [:])!.write(to: output.deletingLastPathComponent().appendingPathComponent("contact-\(page).png"))
        }
        print(String(decoding: data, as: UTF8.self))
    }
}
