import Cocoa

let s: CGFloat = 1024
let img = NSImage(size: NSSize(width: s, height: s))
img.lockFocus()
let bg = NSBezierPath(roundedRect: NSRect(x: 0, y: 0, width: s, height: s).insetBy(dx: 30, dy: 30), xRadius: 210, yRadius: 210)
NSColor(calibratedRed: 0.15, green: 0.12, blue: 0.21, alpha: 1).setFill()
bg.fill()
// potato body
let body = NSBezierPath(ovalIn: NSRect(x: 252, y: 192, width: 520, height: 640))
NSColor(calibratedRed: 0.85, green: 0.66, blue: 0.42, alpha: 1).setFill()
body.fill()
// sprout
let leaf = NSBezierPath(ovalIn: NSRect(x: 470, y: 800, width: 90, height: 150))
NSColor(calibratedRed: 0.42, green: 0.72, blue: 0.35, alpha: 1).setFill()
leaf.fill()
// eyes + smile
NSColor.black.setFill()
NSBezierPath(ovalIn: NSRect(x: 392, y: 560, width: 48, height: 48)).fill()
NSBezierPath(ovalIn: NSRect(x: 584, y: 560, width: 48, height: 48)).fill()
let smile = NSBezierPath()
smile.move(to: NSPoint(x: 420, y: 440))
smile.curve(to: NSPoint(x: 604, y: 440), controlPoint1: NSPoint(x: 470, y: 356), controlPoint2: NSPoint(x: 554, y: 356))
smile.lineWidth = 20
smile.lineCapStyle = .round
NSColor.black.setStroke()
smile.stroke()
img.unlockFocus()
let rep = NSBitmapImageRep(data: img.tiffRepresentation!)!
let png = rep.representation(using: .png, properties: [:])!
try! png.write(to: URL(fileURLWithPath: CommandLine.arguments[1]))
print("icon written")
