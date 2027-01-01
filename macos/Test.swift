import Cocoa
import WebKit

class T: NSObject, NSApplicationDelegate, WKNavigationDelegate {
    var web: WKWebView!
    var win: NSWindow!
    var phase = 0
    var log: [String] = []

    func applicationDidFinishLaunching(_ n: Notification) {
        print("[harness] launching")
        Timer.scheduledTimer(withTimeInterval: 20, repeats: false) { _ in
            print("[harness] WATCHDOG phase=\(self.phase)")
            self.log.forEach { print($0) }
            NSApp.terminate(nil)
        }
        win = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 980, height: 640),
            styleMask: [.titled, .closable], backing: .buffered, defer: false)
        web = WKWebView(frame: NSRect(x: 0, y: 0, width: 980, height: 640))
        win.contentView!.addSubview(web)
        web.navigationDelegate = self
        let url = URL(fileURLWithPath: "/Users/a1234/Desktop/games/potato-survivors/dist/game.html")
        web.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        win.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }

    func step(_ js: String, _ delay: Double) {
        print("[harness] step\(phase) -> \(js.prefix(60))")
        web.evaluateJavaScript(js) { r, e in
            self.log.append("step\(self.phase): \(r.map { String(describing: $0) } ?? "nil") err=\(e?.localizedDescription ?? "-")")
            print(self.log.last!)
            self.phase += 1
            if self.phase <= 6 {
                DispatchQueue.main.asyncAfter(deadline: .now() + delay) { self.next() }
            } else {
                self.log.forEach { print($0) }
                NSApp.terminate(nil)
            }
        }
    }

    func next() {
        switch phase {
        case 0: step("JSON.stringify({canvas:!!document.querySelector('canvas'),mode:G.mode,w:document.querySelector('canvas').width})", 0.2)
        case 1: step("window.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));G.mode", 0.2)
        case 2: step("newRun(0);JSON.stringify({mode:G.mode,hp:G.player.hp})", 1.6)
        case 3: step("window.dispatchEvent(new KeyboardEvent('keydown',{key:'d'}));'moved-key-sent'", 1.2)
        case 4: step("JSON.stringify({mode:G.mode,waveT:G.waveT.toFixed(1),x:G.player.x.toFixed(0),enemies:G.enemies.length,kills:G.kills})", 0.1)
        case 5: step("'done'", 0.1)
        default: break
        }
    }

    func webView(_ w: WKWebView, didFinish nav: WKNavigation!) {
        print("[harness] didFinish")
        next()
    }
    func applicationShouldTerminateAfterLastWindowClosed(_ s: NSApplication) -> Bool { true }
}

let a = NSApplication.shared
a.setActivationPolicy(.accessory)
let t = T()
a.delegate = t
a.run()
