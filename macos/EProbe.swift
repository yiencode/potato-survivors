import Cocoa
import WebKit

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

    func step(_ js: String, _ delay: Double, _ done: @escaping (String?) -> Void) {
        web.evaluateJavaScript(js) { r, _ in
            done(r as? String)
            DispatchQueue.main.asyncAfter(deadline: .now() + delay, execute: { self.tail() })
        }
    }

    func tail() {
        phase += 1
        switch phase {
        case 1:
            step("newRun(0);G.ebullets.push({x:G.player.x+50,y:G.player.y,vx:0,vy:0,dmg:1,life:99});G.enemies.length=0;'seeded'", 0.5) { s in
                print("seed:", s ?? "nil")
            }
        case 2:
            step(T.probeJs, 0.1) { s in print("PROBE:", s ?? "nil"); NSApp.terminate(nil) }
        default: NSApp.terminate(nil)
        }
    }

    static let probeJs = """
    (() => {
      const cx = document.querySelector('canvas').getContext('2d');
      const px = (x, y) => { const d = cx.getImageData(x, y, 1, 1).data; return d[0] + ',' + d[1] + ',' + d[2]; };
      const bx = Math.round(480 + 50), by = 300;
      return JSON.stringify({
        core: px(bx, by),
        ring: px(bx + 4, by),
        glow: px(bx + 11, by),
        bg: px(bx + 30, by)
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
