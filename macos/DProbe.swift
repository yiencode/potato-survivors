import Cocoa
import WebKit
import Foundation

class T: NSObject, NSApplicationDelegate, WKNavigationDelegate {
    var web: WKWebView!
    var win: NSWindow!
    var phase = 0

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

    func step(_ js: String, _ delay: Double) {
        web.evaluateJavaScript(js) { r, e in
            let rs = r.map { String(describing: $0) } ?? "nil"
            print("step" + String(self.phase) + ": " + rs + " err=" + (e?.localizedDescription ?? "-"))
            self.phase += 1
            DispatchQueue.main.asyncAfter(deadline: .now() + delay) { self.tail() }
        }
    }

    func tail() {
        switch phase {
        case 1: step("handleBtn('start');handleBtn('char0');G.mode", 0.4)
        case 2: step("""
        (() => {
          const cx = document.querySelector('canvas').getContext('2d');
          const px = (x, y) => { const d = cx.getImageData(x, y, 1, 1).data; return d[0] + ',' + d[1] + ',' + d[2]; };
          return JSON.stringify({b0: px(71, 300), b1: px(286, 300), b2: px(501, 300), b3: px(716, 300)});
        })()
        """, 0.3)
        case 3: step("handleBtn('diff3');JSON.stringify({mode:G.mode,diff:G.diff.name})", 0.3)
        case 4: step("spawnEnemy('grunt');JSON.stringify({hp:G.enemies[0].maxhp,wave:G.wave})", 0.1)
        default: NSApp.terminate(nil)
        }
    }

    func webView(_ w: WKWebView, didFinish nav: WKNavigation!) { phase = 1; tail() }
    func applicationShouldTerminateAfterLastWindowClosed(_ s: NSApplication) -> Bool { true }
}

let a = NSApplication.shared
a.setActivationPolicy(.accessory)
let t = T()
a.delegate = t
a.run()
