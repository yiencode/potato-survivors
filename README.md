# 🥔 土豆幸存者 (Potato Survivors)

受《土豆兄弟》(Brotato) 启发的轻量 Roguelite 割草生存游戏，纯 HTML5 Canvas，无依赖。

## 运行

直接用浏览器打开 `index.html` 即可；或：

```sh
cd potato-survivors && python3 -m http.server 8080
# 浏览器访问 http://localhost:8080
```

## 打包产物（dist/）

| 文件 | 说明 |
|---|---|
| 土豆幸存者.dmg | macOS：打开后把 土豆幸存者.app 拖进 Applications 即可（已 ad-hoc 签名） |
| 土豆幸存者-Windows.zip | Windows 10/11 x64：解压后双击 PotatoSurvivors.exe（exe 需与 WebView2Loader.dll 同目录，zip 里已放好） |
| game.html | 纯网页版，浏览器直接打开 |

- Windows 版依赖系统 WebView2 Runtime（Win10/11 一般自带或随 Edge 安装）；缺失时自动用默认浏览器打开游戏。
- 首次启动 exe 会解压运行时到 `%LOCALAPPDATA%\PotatoSurvivors`，稍等几秒属正常。

## 重新构建

```sh
# 单文件网页版（macOS/Linux 均可）
bun build-single.mjs

# macOS .app（需 Xcode Command Line Tools）
cd macos && sh build.sh

# Windows exe（需 .NET 8 SDK，在 macOS 上交叉编译）
cd win && dotnet publish -c Release -o publish
```

## 玩法

- WASD / 方向键移动，武器自动攻击最近的敌人
- 共 5 波：前 4 波限时生存，第 5 波击杀 Boss 获胜
- 击杀掉落经验（升级三选一强化）和材料（货币）
- 波间进商店：买武器（最多 6 格）、买道具、刷新货架；重复武器可升级（最高 Lv3，伤害+30%/级，攻速+10%/级）
- 8 种武器：手枪/冲锋枪/霰弹/环绕土豆/狙击枪/激光笔(穿透)/火箭筒(爆炸)/喷火器
- 每波开始时自动回满血（每波一次）
- 8 种敌人：杂兵/疾跑/坦克/远程 + 分裂体（死后裂成2只）/自爆虫（死亡爆炸）/狙击手（超远程）/Boss
- 20 种道具：伤害/攻速/移速/生命/射程/幸运/回血/暴击/爆伤/减伤/吸血/穿透/磁铁/贪婪/荆棘/炸弹/处决/经验/玻璃大炮/击退
- 本地战绩记录（局数/胜场/最佳波次/击杀纪录）
- 暂停与存档：Esc/P 暂停，可选「保存并退出」；主菜单「继续上局」恢复；每波开始/结束自动存档；死亡或胜利后存档清除
- 程序化背景音乐（菜单/战斗/Boss/商店四种曲目）+ 全套音效，M 键静音
- 3 名角色可选，死亡即重开

## 操作

| 按键 | 作用 |
|---|---|
| WASD / 方向键 | 移动 |
| 1 / 2 / 3 | 升级时选择强化 |
| Enter | 确认 / 下一波 / 重开 |
| Esc / P | 暂停（可保存并退出） |
| F | 全屏切换 |
| M | 静音/取消静音 |
| 鼠标点击 | 所有按钮 |
