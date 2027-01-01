using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.WinForms;

static class Program
{
    [STAThread]
    static void Main()
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new MainForm());
    }

    static string GameDir => Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
        "PotatoSurvivors");

    static string ExtractGame()
    {
        Directory.CreateDirectory(GameDir);
        var dest = Path.Combine(GameDir, "game.html");
        using var res = Assembly.GetExecutingAssembly()
            .GetManifestResourceStream("PotatoSurvivors.game.html");
        if (res == null) throw new InvalidOperationException("embedded game.html missing");
        using var fs = File.Create(dest);
        res.CopyTo(fs);
        return dest;
    }

    class MainForm : Form
    {
        readonly WebView2 web = new WebView2();
        string gamePath;

        public MainForm()
        {
            Text = "土豆幸存者";
            Width = 992;
            Height = 688;
            StartPosition = FormStartPosition.CenterScreen;
            web.Dock = DockStyle.Fill;
            Controls.Add(web);
            Load += async (_, _) => await InitAsync();
        }

        async Task InitAsync()
        {
            gamePath = ExtractGame();
            try
            {
                await web.EnsureCoreWebView2Async();
                web.CoreWebView2.NavigationStarting += (_, e) =>
                {
                    var src = web.CoreWebView2.Source;
                    if (!string.IsNullOrEmpty(src) &&
                        (e.Uri.StartsWith("http://", StringComparison.OrdinalIgnoreCase) ||
                         e.Uri.StartsWith("https://", StringComparison.OrdinalIgnoreCase)))
                    {
                        Process.Start(new ProcessStartInfo(e.Uri) { UseShellExecute = true });
                        e.Cancel = true;
                    }
                };
                web.Source = new Uri(gamePath);
            }
            catch
            {
                // 没有 WebView2 Runtime 时退回默认浏览器打开
                Process.Start(new ProcessStartInfo(gamePath) { UseShellExecute = true });
                Close();
            }
        }
    }
}
