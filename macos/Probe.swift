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

    func step(_ js: String, _ delay: Double, _ done: @escaping (String?) -> Void) {
        web.evaluateJavaScript(js) { r, e in
            done(r as? String)
            DispatchQueue.main.asyncAfter(deadline: .now() + delay, execute: { self.tail() })
        }
    }
    var phase = 0
    var last = "-"
    func tail() {
        phase += 1
        switch phase {
        case 1: step("newRun(0);G.player.weapons.push({key:'smg',cd:0.05});G.player.weapons.push({key:'orb',cd:0.2});'seeded'", 1.5) { s in self.last = s ?? "nil"; print("seed:", self.last); }
        case 2: step(T.probeJs, 0.1) { s in print("PROBE:", s ?? "nil"); NSApp.terminate(nil) }
        default: NSApp.terminate(nil)
        }
    }

    static let probeJs = """
    (() => {
      const cx = document.querySelector('canvas').getContext('2d');
      const px = (x, y) => { const d = cx.getImageData(x, y, 1, 1).data; return d[0] + ',' + d[1] + ',' + d[2]; };
      return JSON.stringify({
        slot1bg: px(386, 538),
        borderGold: px(381, 552),
        borderBlue: px(433, 552),
        borderPurple: px(485, 552),
        slot4interior: px(542, 552),
        labelArea: px(402, 587)
      });
    })()
    """

    func webView(_ w: WKWebView, didFinish nav: WKNavigation!) { tail() }
    func applicationShouldTerminateAfterLastWindowClosed(_ s: NSApplication) -> Bool { true }
}

let a = NSApplication.shared
a.setActivationPolicy(.accessory)
let t = T()
a.delegate = t
a.run()
