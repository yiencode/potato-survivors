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
        Timer.scheduledTimer(withTimeInterval: 20, repeats: false) { _ in
            print("WATCHDOG"); NSApp.terminate(nil)
        }
    }

    func step(_ js: String, _ delay: Double) {
        web.evaluateJavaScript(js) { r, e in
            let rs = r.map { String(describing: $0) } ?? "nil"
            print("step" + String(self.phase) + ": " + rs + " err=" + (e?.localizedDescription ?? "-"))
            self.phase += 1
            if self.phase <= 2 {
                DispatchQueue.main.asyncAfter(deadline: .now() + delay) { self.tail() }
            } else { NSApp.terminate(nil) }
        }
    }

    func tail() {
        switch phase {
        case 1: step("newRun(0);'run'", 0.8)
        case 2: step("(() => { G.player.iframe=0; draw(); const cx=document.querySelector('canvas').getContext('2d'); const k=window.__SCALE||1; const px=(x,y)=>{const d=cx.getImageData(Math.round(x*k),Math.round(y*k),1,1).data;return d[0]+','+d[1]+','+d[2];}; return JSON.stringify({k,eyeWhite:px(473,295),body:px(480,306),shadow:px(480,320),sprout:px(487,283)}); })()", 0.1)
        default: break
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
