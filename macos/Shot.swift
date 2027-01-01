import Cocoa
import WebKit

class T: NSObject, NSApplicationDelegate, WKNavigationDelegate {
    var web: WKWebView!
    var win: NSWindow!

    func applicationDidFinishLaunching(_ n: Notification) {
        win = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 980, height: 640),
            styleMask: [.titled, .closable], backing: .buffered, defer: false)
        web = WKWebView(frame: NSRect(x: 0, y: 0, width: 980, height: 640))
        win.contentView!.addSubview(web)
        web.navigationDelegate = self
        let url = URL(fileURLWithPath: "/Users/a1234/Desktop/games/potato-survivors/dist/game.html")
        web.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        win.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
        Timer.scheduledTimer(withTimeInterval: 25, repeats: false) { _ in
            print("WATCHDOG"); NSApp.terminate(nil)
        }
    }

    func step(_ js: String, _ delay: Double, _ done: @escaping () -> Void) {
        web.evaluateJavaScript(js) { _, _ in
            DispatchQueue.main.asyncAfter(deadline: .now() + delay, execute: done)
        }
    }

    func webView(_ w: WKWebView, didFinish nav: WKNavigation!) {
        step("newRun(0,1,true);G.player.weapons.push({key:'smg',cd:0});G.player.mat=37;G.wave=3;G.waveT=20;['grunt','runner','tank','shooter','splitter','bomber','sniper'].forEach((ty,i)=>spawnEnemy(ty,G.player.x+120+i*60,G.player.y-80+(i%3)*70));spawnEnemy('boss',G.player.x+40,G.player.y+150);G.player.iframe=99;", 0.1) {
            self.step("'ok'", 1.2) {
                self.web.evaluateJavaScript("document.querySelector('canvas').toDataURL('image/png')") { r, e in
                    guard let s = r as? String,
                          let b64 = Data(base64Encoded: s.components(separatedBy: ",").last ?? ""),
                          let img = NSImage(data: b64),
                          let tiff = img.tiffRepresentation,
                          let rep = NSBitmapImageRep(data: tiff),
                          let png = rep.representation(using: .png, properties: [:]) else {
                        print("CAPTURE FAIL: \(e?.localizedDescription ?? "parse")"); NSApp.terminate(nil); return
                    }
                    try? png.write(to: URL(fileURLWithPath: "/tmp/map.png"))
                    print("CAPTURED /tmp/map.png")
                    NSApp.terminate(nil)
                }
            }
        }
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ s: NSApplication) -> Bool { true }
}

let a = NSApplication.shared
a.setActivationPolicy(.accessory)
let t = T()
a.delegate = t
a.run()
