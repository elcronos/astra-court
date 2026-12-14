# White 9 · Jersey study

[Open the offline viewer](https://elcronos.github.io/astra-court/white-9/) in a WebGL 2 browser. Rotate by dragging, zoom by pinching or scrolling, or select a view. With the canvas focused, use the arrow keys and plus or minus. Choose a replay frame to enlarge it. The colour samples are near the bottom of the page.

## Evidence

The track is most likely Beijing Royal Fighters guard Grant Riller (里勒). The rear print shows 北控集团 above a large 9. The [7 March 2024 game sheet](https://cba.sports.sina.com.cn/look_scores.php?m_id=21289) lists Beijing’s 里勒 as #9. Both teams’ five replay numbers match the corresponding game rosters. The [season roster](https://hooppedia.com/teams/beijing-royal-fighters?saison=2023-2024) and [captioned Beijing News photo](https://www.bjnews.com.cn/detail/1710900483169819.html) support that identification. The clip does not name the participant or establish the quarter. No face comparison was used.

| Reference | What to look for |
|---|---|
| [7 March, Dongguan](https://www.news.cn/sports/20240308/977ae612da0341ad984f0992bd0c9267/c.html) | White #9 is on the left in the first photo captioned 孟子凯. Check the white left sleeve, white socks, red-orange shoes, dark side panels and yellow-green laces. The caption names the teammate in the centre. |
| [19 March, Tianjin game](https://www.news.cn/sports/20240320/41bf04d52eb34caaa7fb858884481492/c.html) | The shot captioned 里勒 shows the front number, stepped purple band, gold scroll, side stripes and edging. |
| [24 March, return fixture](https://english.news.cn/20240325/2882aee856c547e39320c9ddacb782b6/c.html) | The caption naming Grant Riller gives a closer view of his hair and beard. This was a different game. |

[Player metadata](player.json) records each source and the measurements separately. His [2020 combine figures](https://www.sportiveworld.com/en/player/0bd42967-14ee-4879-a484-cbad114b005a) give an approximate 196.2 cm wingspan, 20.3 cm hand length and 21.6 cm spread from thumb to little finger. The [Sina profile](https://cba.sports.sina.com.cn/player.php?id=7563) gives 185 cm and the [NBA profile](https://www.nba.com/stats/player/1630203/career) gives 188 cm. Both list 86 kg. The combine predates the footage and none of these dimensions tells us the individual finger poses at the time of contact with the ball.

## Model and materials

[White-9.glb](White-9.glb) contains a static hollow jersey with a separate lining, bound edges and folds. Y is up, the front faces +Z and the origin is at the hem. Its approximate dimensions are 52.4 × 76.5 × 33.8 cm. It has no body, skeleton or motion. Its cut and small insignia are estimates. It is a standalone study outside the public replay.

- [Front colour](material/front.png) and [rear colour](material/back.png) are opaque sRGB patterns with top-left origin when viewed as images. Each reads from outside the garment.
- The [fabric normal map](material/normal.png) uses linear data and tangent space. The GLB uses a normal scale of 0.37, roughness of 0.79 and zero metalness for both main panels. The binding and lining share vertex colours and a roughness of 0.86.
- [Measured colours](material/samples.json) include crop coordinates and sampling sizes. The colours show what the cameras saw. Use them to check a render in arena lighting. Baking them into the base colour would add the shadows a second time.

## Rebuild and verification

The supplied HTML and GLB run without a development environment. To rebuild, use Node.js 20 or later, Chrome, and the versions in [package.json](package.json). Install with `npm install`. The canvas lettering was produced on macOS with PingFang SC. Missing fonts can change the lettering. Keep the supplied maps to reproduce this appearance on other platforms.

- `npm run build` regenerates the geometry, maps, GLB and self-contained viewer. The viewer includes the existing sample table and the front render as a fallback.
- `npm run inspect` uses the local 3d-asset-creator tools on macOS. It writes a validation report and four directions plus a game camera and scale views. Set the environment variable D to the installed skill directory when it is outside the default path.
- `npm test` checks embedded images, GLB bytes, responsive widths, controls and offline loading. It also samples the source crops and generates [the preview](White-9-preview.png). After changing source frames or regenerating the fallback, run `npm run preview` to rebundle the HTML.

The [inspection](qa/White-9.inspect.json) found 21,888 triangles, four draw calls, three materials and three 1024-pixel maps. The Khronos validator reported no errors or warnings. [Visual review](qa/white9/critic.json) found the fabric folds softer than in the game photos. The phone checks used resized Chrome viewports and touch emulation. Physical device speed remains untested.

See [credits and scope](LICENSES.md) before using this research outside the project.
