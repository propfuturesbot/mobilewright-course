// Prints the text macOS Vision reads in each image given on the command line ("== file" header per image).
import Foundation
import Vision
import AppKit

for path in CommandLine.arguments.dropFirst() {
    guard let img = NSImage(contentsOfFile: path),
          let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { continue }
    let req = VNRecognizeTextRequest()
    req.recognitionLevel = .accurate
    req.usesLanguageCorrection = false
    try? VNImageRequestHandler(cgImage: cg).perform([req])
    print("== \(path)")
    for obs in req.results ?? [] {
        if let t = obs.topCandidates(1).first?.string { print(t) }
    }
}
