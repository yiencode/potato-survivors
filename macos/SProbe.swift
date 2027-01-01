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
        Timer.scheduledTimer(withTimeInterval: 20, repeats: false) { _ in
            print("WATCHDOG"); NSApp.terminate(nil)
        }
    }

    func webView(_ w: WKWebView, didFinish nav: WKNavigation!) {
        web.evaluateJavaScript("""
        (() => {
          const c = document.querySelector('canvas');
          const r = c.getBoundingClientRect();
          return JSON.stringify({
            internal: c.width + 'x' + c.height,
            cssSize: Math.round(r.width) + 'x' + Math.round(r.height),
            viewport: innerWidth + 'x' + innerHeight,
            scale: window.__SCALE,
            dpr: devicePixelRatio,
            audio: (typeof S !== 'undefined') + '/' + (typeof MUSIC !== 'undefined') + '/' + (typeof AU !== 'undefined')
          });
        })()
        """) { r, e in
            print("PROBE: " + (r.map { String(describing: $0) } ?? "nil") + " err=" + (e?.localizedDescription ?? "-"))
            NSApp.terminate(nil)
        }
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ s: NSApplication) -> Bool { true }
}

let a = NSApplication.shared
a.setActivationPolicy(.accessory)
let t = T()
a.delegate = t
a.run()
