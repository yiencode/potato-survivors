import Cocoa

let s: CGFloat = 1024
let img = NSImage(size: NSSize(width: s, height: s))
img.lockFocus()

// background: deep purple radial gradient
let bgRect = NSRect(x: 0, y: 0, width: s, height: s).insetBy(dx: 26, dy: 26)
let bg = NSBezierPath(roundedRect: bgRect, xRadius: 216, yRadius: 216)
NSGraphicsContext.saveGraphicsState()
bg.addClip()
let bgGrad = NSGradient(colors: [
  NSColor(calibratedRed: 0.24, green: 0.20, blue: 0.38, alpha: 1),
  NSColor(calibratedRed: 0.10, green: 0.08, blue: 0.16, alpha: 1)
])!
bgGrad.draw(in: bgRect, angle: -90)
// sparkles
NSColor(white: 1, alpha: 0.5).setFill()
for (sx, sy, sr) in [(180.0, 820.0, 5.0), (850.0, 760.0, 4.0), (150.0, 300.0, 3.5), (880.0, 260.0, 4.5), (520.0, 900.0, 3.0)] {
  NSBezierPath(ovalIn: NSRect(x: sx, y: sy, width: sr * 2, height: sr * 2)).fill()
}
NSGraphicsContext.restoreGraphicsState()

// gold border
bg.lineWidth = 14
NSColor(calibratedRed: 0.85, green: 0.68, blue: 0.25, alpha: 1).setStroke()
bg.stroke()

// potato shadow
NSColor(white: 0, alpha: 0.35).setFill()
NSBezierPath(ovalIn: NSRect(x: 292, y: 130, width: 440, height: 90)).fill()

// potato body with gradient
let bodyRect = NSRect(x: 252, y: 180, width: 520, height: 620)
let body = NSBezierPath(ovalIn: bodyRect)
NSGraphicsContext.saveGraphicsState()
body.addClip()
let bodyGrad = NSGradient(colors: [
  NSColor(calibratedRed: 0.93, green: 0.78, blue: 0.55, alpha: 1),
  NSColor(calibratedRed: 0.72, green: 0.52, blue: 0.30, alpha: 1),
  NSColor(calibratedRed: 0.52, green: 0.36, blue: 0.20, alpha: 1)
])!
bodyGrad.draw(in: bodyRect, angle: -60)
// spots
NSColor(calibratedRed: 0.45, green: 0.30, blue: 0.16, alpha: 0.8).setFill()
NSBezierPath(ovalIn: NSRect(x: 330, y: 300, width: 44, height: 30)).fill()
NSBezierPath(ovalIn: NSRect(x: 640, y: 620, width: 50, height: 34)).fill()
NSBezierPath(ovalIn: NSRect(x: 380, y: 680, width: 36, height: 24)).fill()
NSGraphicsContext.restoreGraphicsState()
body.lineWidth = 10
NSColor(calibratedRed: 0.35, green: 0.24, blue: 0.13, alpha: 1).setStroke()
body.stroke()

// sprout: stem + two leaves
let stem = NSBezierPath()
stem.move(to: NSPoint(x: 512, y: 790))
stem.curve(to: NSPoint(x: 540, y: 880), controlPoint1: NSPoint(x: 512, y: 830), controlPoint2: NSPoint(x: 520, y: 860))
stem.lineWidth = 16
stem.lineCapStyle = .round
NSColor(calibratedRed: 0.36, green: 0.62, blue: 0.30, alpha: 1).setStroke()
stem.stroke()
NSColor(calibratedRed: 0.48, green: 0.78, blue: 0.38, alpha: 1).setFill()
NSBezierPath(ovalIn: NSRect(x: 430, y: 850, width: 110, height: 62)).fill()
NSBezierPath(ovalIn: NSRect(x: 540, y: 880, width: 96, height: 54)).fill()

// eyes: white + pupil + highlight
func eye(_ ex: CGFloat) {
  NSColor.white.setFill()
  NSBezierPath(ovalIn: NSRect(x: ex, y: 540, width: 92, height: 108)).fill()
  NSColor(calibratedRed: 0.13, green: 0.12, blue: 0.16, alpha: 1).setFill()
  NSBezierPath(ovalIn: NSRect(x: ex + 22, y: 566, width: 48, height: 58)).fill()
  NSColor.white.setFill()
  NSBezierPath(ovalIn: NSRect(x: ex + 30, y: 600, width: 18, height: 18)).fill()
}
eye(380)
eye(552)

// smirk
let smile = NSBezierPath()
smile.move(to: NSPoint(x: 420, y: 430))
smile.curve(to: NSPoint(x: 620, y: 450), controlPoint1: NSPoint(x: 480, y: 360), controlPoint2: NSPoint(x: 570, y: 380))
smile.lineWidth = 22
smile.lineCapStyle = .round
NSColor(calibratedRed: 0.25, green: 0.16, blue: 0.10, alpha: 1).setStroke()
smile.stroke()

img.unlockFocus()
let rep = NSBitmapImageRep(data: img.tiffRepresentation!)!
let png = rep.representation(using: .png, properties: [:])!
try! png.write(to: URL(fileURLWithPath: CommandLine.arguments[1]))
print("icon written")
