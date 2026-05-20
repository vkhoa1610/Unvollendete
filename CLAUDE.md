# Unvollendete — Game Design Document

> "Chưa hoàn thành. Nhưng đã đủ."

---

## Tổng Quan

Narrative RPG turnbase, pixel art 2D, chỉ target macOS.
Solo developer. Story-focused, combat nhẹ kiểu PKM.

**Thematic core:** Có phải ai cũng ác từ tâm can, hay chỉ một ý nghĩ khác đi có thể thay đổi tất cả?

---

## Tech Stack

| Layer | Technology |
|---|---|
| Story/Dialogue | Ink (`.ink` files) |
| Story Runtime | inkjs |
| Visual Engine | Phaser.js 3 |
| Language | TypeScript |
| Bundler | Vite |
| macOS Packaging | Tauri |

---

## Story

### Lore

Nhân vật chính — một người đàn ông — năm 20 tuổi bị oan, bị hại, gần chết.
Trong khoảnh khắc ranh giới sống chết, ký hợp đồng với một thực thể:

> *"Ta cho ngươi sống lại. Đổi lại — ngươi bắt đầu từ tuổi 60, mỗi năm trôi qua ngươi trẻ ngược lại."*

Anh ký mà không đọc kỹ điều khoản ẩn:
**Lời nguyền không chỉ đảo ngược tuổi — nó xóa ký ức và trao cho anh một narrative mới: anh là "Watcher", một thực thể quan sát đang cố hoàn thành câu chuyện của người đã chết oan.**

*Người đã chết oan đó — chính là bản thân anh năm 20 tuổi.*

### Timeline Thật

**Năm 20 tuổi**
Bị oan → gần chết → ký hợp đồng → sống lại.

**Năm 20 → 60 tuổi (40 năm)**
Sống với hận thù. Phục thù từng người. Mỗi lần thỏa mãn chỉ tạo ra khoảng trống lớn hơn.
Dần trở thành thứ tệ hơn tất cả những người từng hại mình.
Năm 60 tuổi — nhìn lại, lần đầu tự hỏi: *ai mới là người thực sự có tội?*

**Năm 60 tuổi — chết thật**
Lời nguyền kích hoạt. Tuổi đảo ngược. Ký ức bị xóa.
Anh tỉnh dậy — tin mình là Watcher.

### Hành Trình Từ 60 Về 20

Anh điều tra "câu chuyện của người đã chết oan" — thực ra là điều tra chính mình.
Mỗi map, mỗi vật phẩm, mỗi encounter dần reveal sự thật về 40 năm bị xóa.

**Tuổi về gần 20 → frozen.**

Anh nghĩ bị kẹt vì: *tìm thấy bằng chứng mình từng là vampire → vampire không già → lời nguyền bị block.*

**Sự thật:** Vampire không liên quan. Lời nguyền đang chờ một điều kiện duy nhất — anh phải **thực sự thừa nhận** những gì mình đã làm trong 40 năm đó. Không có lý do biện hộ. Không đổ lỗi cho hoàn cảnh.

Khi thừa nhận được → tuổi tiếp tục → lời nguyền kết thúc.

### 3 Lớp Twist

```
Lớp 1 — Player tin:
"Watcher" bị kẹt vì vampire host không già được

Lớp 2 — Reveal giữa game:
Không có Watcher. Chỉ có main character với lời nguyền
đang điều tra chính bản thân mình

Lớp 3 — Reveal cuối game:
Vampire không phải lý do bị kẹt
Tuổi frozen vì chưa thực sự đối mặt với tội lỗi của mình
```

### Dual Line — Kể Qua Vật Phẩm

Không switch nhân vật. Chỉ 1 POV duy nhất.

Khi tìm thấy vật phẩm trong map → trigger flashback ngắn dạng visual novel.
Flashback không playable — chỉ đọc và xem.
Mỗi flashback reveal một mảnh của 40 năm bị xóa.

Player luôn là Main. Flashback là "excursion" ngắn rồi về lại.

---

## Gameplay

### Core Loop

```
Mỗi ngày → di chuyển trong map
         → tìm skill / vật phẩm / lore
         → encounter với bóng ma ký ức
         → tốn ngày
Hết cap ngày → chuyển map tự động
Map 3 cuối → Boss → Ending
```

### 40 Ngày — Date System

Tổng 40 ngày. Hard cap per map. Ngày dư KHÔNG carry sang map tiếp.

```
Map 1: tối đa 15 ngày  (tuổi 60 → 40)
Map 2: tối đa 13 ngày  (tuổi 40 → 20)
Map 3: tối đa 12 ngày  (tuổi 20, boss + ending)
```

Ngày tốn:
- Lấy skill thường: 1 ngày
- Lấy skill hiếm: 2-3 ngày
- Lấy vật phẩm lore: 1 ngày
- Thua encounter: tốn thêm ngày

Về dưới 20 tuổi = **bad ending.**

### 3 Map

| Map | Tuổi | Tone Visual | Ký ức chủ đạo |
|---|---|---|---|
| Map 1 | 60 → 40 | Sepia, nặng nề | Hối hận tuổi già |
| Map 2 | 40 → 20 | Tối, đỏ dần | Tội lỗi đang xảy ra |
| Map 3 | 20 | Đen trắng, sharp | Hận thù thuần túy |

Narrative trigger chuyển map — không phải game ép mà story ép.

---

## Skill System

### 3 Skill Tree Theo Age Bracket

```
Age 60 — Wisdom Tree
├── Nhánh A: Thao túng tâm lý
├── Nhánh B: Nhìn thấu ký ức
└── Nhánh C: Chịu đựng / phòng thủ

Age 40 — Balance Tree
├── Nhánh A: Kiểm soát cảm xúc
├── Nhánh B: Phản đòn
└── Nhánh C: Buff / hỗ trợ

Age 20 — Rage Tree
├── Nhánh A: Damage thuần
├── Nhánh B: Liều lĩnh / all-in
└── Nhánh C: Hận thù tích lũy (stack)
```

### Rules

- Skill gắn với bracket — chỉ dùng được khi đang ở đúng age bracket đó
- Không thể lấy hết trong 1 run vì giới hạn ngày
- Skill unlock qua story choice, không phải grind — nhánh "Hận thù tích lũy" chỉ unlock nếu run đó chọn dialogue hướng về hận thù
- Không có exp, không có level up — thắng encounter unlock hiểu biết mới ảnh hưởng dialogue và ending

### Trade-off Per Run

```
Full Wisdom (Map 1 heavy):
→ Mạnh đầu game, yếu dần về cuối
→ Dễ good ending nhất

Full Rage (Map 3 heavy):
→ Yếu đầu, mạnh cuối
→ High risk — cuối game gần bad ending nhất

Balanced:
→ Flexible nhất
→ Dễ secret ending nhất
```

---

## Boss System

### Structure

Boss là **bản thân main character** ở các giai đoạn khác nhau.
Boss dùng skill tree mà player **chưa chọn trong run này** → player thấy combo mới → tò mò run sau.

```
Stage đầu  → Boss là Main 20 tuổi → dùng Rage tree
Stage giữa → Boss là Main 40 tuổi → dùng Balance tree
Stage cuối → Boss là Main 60 tuổi → dùng Wisdom tree
```

Khi player ở tuổi 60 dùng Wisdom → Boss 20 dùng Rage → contrast rõ: bản thân lúc trẻ hành động bằng cảm xúc thuần túy.

Khi player ở tuổi 20 dùng Rage → Boss 60 dùng Wisdom → reverse hoàn toàn → player đã hiểu cả 2 phía sau hành trình.

### Boss Combo Design

Boss không dùng skill đơn — dùng combo 2-3 skill để player thấy interaction thú vị:

```
Boss Age 20 — Rage A + Rage C:
Mỗi turn stack hận thù → turn 3 release toàn bộ = damage lớn
→ Player thấy lần đầu → muốn thử

Boss Age 60 — Wisdom B + Wisdom A:
Nhìn thấu skill player sắp dùng → thao túng để dùng vào lúc bất lợi
→ Player cảm giác bị đọc vị → muốn dùng combo này
```

### Narrative × Mechanic

| Boss | Ý nghĩa narrative | Ý nghĩa mechanic |
|---|---|---|
| 20 tuổi | Hận thù thuần túy | Rage peak — mạnh nhưng dễ exploit |
| 40 tuổi | Biết sai nhưng không dừng | Balanced — khó đọc nhất |
| 60 tuổi | Thấu hiểu nhưng đã muộn | Wisdom — counter tốt nhưng không tự tấn công được |

---

## Ending System

**Good ending** — dùng ngày hợp lý, hiểu đủ sự thật, thừa nhận tội lỗi → lời nguyền kết thúc đúng nghĩa.

**Bad ending** — tuổi về dưới 20 trước khi thừa nhận được → biến mất mà chưa giải quyết gì. Nhiều loại bad ending tùy mức độ.

**Secret ending** — không chỉ thừa nhận mà còn làm được điều gì đó cụ thể → thay đổi được một thứ trong hiện tại trước khi biến mất.

---

## Player Behavior & Replayability

### Behavior Per Run

```
Run 1 — Collector: lấy càng nhiều skill càng tốt
→ Overwhelmed, không có strategy, thua hoặc bad ending
→ Nhưng thấy nhiều content → không frustrated
→ Run 1 là tutorial tự nhiên

Run 2 — Optimizer: focus hơn, thử build cụ thể
→ Bắt đầu hiểu combo

Run 3+ — Explorer: chủ động thử nhánh chưa từng dùng
→ Replayability thật sự
```

### Replayability Loop

```
Run 1: Wisdom → thấy Boss 20 dùng Rage combo đẹp
Run 2: Rage → thấy Boss 60 dùng Wisdom counter hoàn hảo
Run 3: Balance → thấy Boss 40 dùng combo chưa thấy bao giờ
Run 4: Copy đúng combo Boss 20 từ run 1...
```

---

## Visual Design

- Reference: Octopath Traveler, Sword of Convallaria, BrownDust 2
- Resolution: 320x180 (scaled 3-4x) hoặc 480x270
- Dialogue box: bottom third, semi-transparent dark panel

### Character Sprites

- `char_60.png` — tuổi 60, già nua, nặng nề
- `char_40.png` — tuổi 40, mệt mỏi, bóng tối sau mắt
- `char_20.png` — tuổi 20, trẻ, hận thù trong mắt
- `char_frozen.png` — frozen tại 20, vampire nature thức dậy

### UI Elements

- Day counter (top right): còn X ngày trong map này
- Age indicator (top right): tuổi hiện tại + bracket label
- Skill slots (bottom): các skill đang equipped
- Dialogue box (bottom center)

---

## Ink Variables

```ink
VAR age = 60
VAR current_day = 1
VAR map = 1                    // 1, 2, 3
VAR days_used_map1 = 0
VAR days_used_map2 = 0
VAR days_used_map3 = 0
VAR lore_fragments = 0         // vật phẩm đã tìm thấy
VAR acknowledged = false       // đã thực sự thừa nhận chưa
VAR run_count = 1              // số lần chơi
VAR skill_tree_focus = ""      // "wisdom" | "balance" | "rage" | "mixed"
```

---

## Ink Tags Convention

| Tag | Action |
|---|---|
| `# BACKGROUND: key` | Đổi background |
| `# SPRITE: key` | Đổi character sprite |
| `# MUSIC: key` | Đổi nhạc nền |
| `# SFX: key` | Play sound effect |
| `# FLASHBACK_START` | Bắt đầu flashback visual novel |
| `# FLASHBACK_END` | Kết thúc flashback, về main |
| `# DAY_PASS: 1` | Tốn ngày |
| `# SHAKE` | Screen shake |
| `# FADE_OUT` | Fade to black |
| `# FADE_IN` | Fade in |

---

## Project Structure

```
unvollendete/
├── src/
│   ├── main.ts
│   ├── game/
│   │   ├── scenes/
│   │   │   ├── BootScene.ts
│   │   │   ├── MainMenuScene.ts
│   │   │   ├── MapScene.ts          # Di chuyển, tìm skill/lore
│   │   │   ├── BattleScene.ts       # Turnbase combat PKM-style
│   │   │   ├── DialogueScene.ts     # Ink story + choices
│   │   │   └── FlashbackScene.ts    # Visual novel flashback
│   │   ├── systems/
│   │   │   ├── StoryManager.ts      # Ink integration
│   │   │   ├── AgeSystem.ts         # Age bracket + frozen logic
│   │   │   ├── DaySystem.ts         # Date tracking + cap per map
│   │   │   ├── SkillSystem.ts       # Skill tree + equipped skills
│   │   │   └── BattleSystem.ts      # Turn order, combo, boss AI
│   │   └── config.ts
│   ├── ink/
│   │   ├── main.ink
│   │   ├── map1.ink                 # Ký ức tuổi 60-40
│   │   ├── map2.ink                 # Ký ức tuổi 40-20
│   │   ├── map3.ink                 # Ký ức tuổi 20, boss
│   │   └── flashbacks/
│   │       ├── fb_age20.ink         # Đêm bị oan, ký hợp đồng
│   │       ├── fb_age30.ink         # Bắt đầu phục thù
│   │       ├── fb_age40.ink         # Đã biết sai nhưng không dừng
│   │       └── fb_age50.ink         # Nhìn lại, bắt đầu nghi ngờ
│   └── assets/
│       ├── sprites/
│       ├── backgrounds/
│       └── audio/
├── src-tauri/
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## Implementation Priority

**Phase 1 — Core Loop**
- Vite + Phaser + inkjs setup
- DialogueScene render Ink text + choices
- DaySystem: track ngày, hard cap per map
- AgeSystem: bracket logic, frozen at 20

**Phase 2 — Map & Skill**
- MapScene: di chuyển, tìm skill/lore
- SkillSystem: 3 tree, unlock qua story choice
- Skill slots UI

**Phase 3 — Battle**
- BattleScene turnbase PKM-style
- Boss AI: dùng combo của tree player chưa chọn
- Thua = tốn thêm ngày

**Phase 4 — Story & Flashback**
- Viết Ink cho map1, map2, map3
- FlashbackScene visual novel
- 3 lớp twist implement đúng thứ tự

**Phase 5 — Endings & Polish**
- Good / bad / secret ending logic
- Music, SFX, transitions
- Main menu
- Tauri packaging macOS

---

## References

- Narrative depth: Disco Elysium
- Visual style: Octopath Traveler, Sword of Convallaria
- Combat: Pokémon (turnbase, encounter khi di chuyển)
- Age mechanic: Sifu
- Stage structure: Chaos Zero Nightmare
- Replayability: Hades (mỗi run reveal thêm)

---

## Visual Concept

### Art Style
**Pixel art 2D với pseudo-2.5D background**
- Character và foreground: pixel art thuần
- Background: nhiều layer parallax scrolling tạo depth giả
- Không cần 3D engine — làm trong Phaser với parallax layers
- Reference: Hollow Knight, Blasphemous

### Theme
**German Gothic Fantasy**
- Schloss (lâu đài) hoang tàn
- Dom (nhà thờ) gothic tối tăm
- Cobblestone, gas lamp, Schwarzwald (rừng đen)
- Dark, atmospheric, nặng nề — không phải high fantasy sáng sủa

### Color Palette Per Map

| Map | Palette | Cảm giác |
|---|---|---|
| Map 1 (60 tuổi) | Amber, sepia, gold mờ | Ký ức cũ, hối hận |
| Map 2 (40 tuổi) | Deep crimson, shadow, cold blue | Tội lỗi, tối tăm |
| Map 3 (20 tuổi) | Near monochrome, harsh white, jet black | Hận thù thuần túy |

### Character Sprites
- `char_60.png` — già nua, nặng nề, mắt trũng sâu
- `char_40.png` — mệt mỏi, bóng tối sau mắt, cứng rắn
- `char_20.png` — trẻ, hận thù trong mắt, căng thẳng
- `char_frozen.png` — đóng băng tại 20, vampire nature thức dậy

---

## Tools & Asset Pipeline

### Code & Game Engine

| Tool | Purpose | Cost |
|---|---|---|
| Phaser.js 3 | Game engine | Free |
| Ink + inkjs | Narrative/dialogue | Free |
| Vite + TypeScript | Build system | Free |
| Tauri | macOS packaging | Free |
| LDtk | Level editor, map + parallax layers | Free |

### Pixel Art

| Tool | Purpose | Cost |
|---|---|---|
| Aseprite | Pixel art editor, animation, spritesheet export | $20 hoặc compile từ source free |
| pixel-mcp | MCP server — Claude Code điều khiển Aseprite | Free |

**Aseprite + pixel-mcp workflow:**
```
Claude Code (prompt tiếng Việt)
    ↓ MCP Protocol (tính token chung Claude subscription)
pixel-mcp server
    ↓ Lua scripts
Aseprite Editor
    ↓ Export PNG spritesheet
Phaser.js
```

**Compile Aseprite từ source (macOS — free, hợp lệ):**
```bash
brew install cmake ninja
git clone --recursive https://github.com/aseprite/aseprite.git
# Download Skia từ github.com/aseprite/skia/releases (đúng chip)
cd aseprite && mkdir build && cd build
cmake [options per chip] ..
ninja aseprite
```
⚠️ Chỉ clone từ official repo `github.com/aseprite/aseprite` — không dùng script bên thứ 3.
License: được dùng personal use + tạo commercial art. Không được share/bán compiled version.

### Background & Concept Art

| Tool | Purpose | Cost |
|---|---|---|
| Leonardo.ai | Generate German gothic concept reference | Free (150 token/ngày) |
| Pixel It / Pixelator | Convert AI image sang pixel art | Free |
| itch.io asset packs | Placeholder giai đoạn prototype | Free/$5-20 |

### Audio

| Tool | Purpose | Cost |
|---|---|---|
| Freesound.org | SFX gothic, cathedral, dark ambient | Free |
| OpenGameArt.org | Music RPG gothic | Free |
| Suno AI | Generate nhạc nền | Free tier |

### Asset Pipeline Per Phase

```
Phase 1 — Prototype:
itch.io free packs → placeholder
Focus gameplay + story trước, không vẽ gì

Phase 2 — Visual:
Leonardo.ai → concept reference
Pixel It → convert sang pixel
Aseprite + pixel-mcp → touch up + animate
LDtk → map + parallax layers

Phase 3 — Polish:
Aseprite → final animation
Freesound + Suno → audio
Tauri → macOS .app
```

### Free Asset Sources
- `itch.io/game-assets/free/tag-pixel-art` — search: gothic, castle, dark fantasy
- `opengameart.org` — CC license
- `kenney.nl/assets` — high quality free packs

---

## Platform & Distribution Strategy

### Target Platforms
- **Primary:** macOS (Tauri packaging)
- **Distribution:** itch.io → Steam → Apple Arcade (long term)

### Platform Overview

| Platform | Barrier | Audience | Revenue | Timing |
|---|---|---|---|---|
| itch.io | Rất thấp, free | Nhỏ nhưng engaged | Thấp | Chapter 1 xong |
| Steam | $100 one-time fee | Rất lớn | 70% revenue share | Early Access |
| Apple Arcade | Rất cao, Apple chọn | Khổng lồ | Flat fee từ Apple | Long term goal |

---

### Launch Roadmap

```
Giai đoạn 1 — Validate (itch.io)
Chapter 1 hoàn chỉnh → upload free trên itch.io
→ Get feedback từ narrative game community
→ Build audience, mailing list
→ Validate story và mechanic

Giai đoạn 2 — Build Momentum (Steam)
Tạo Steam page sớm dù game chưa xong → collect wishlist
→ Upload Chapter 1 làm Steam Demo
→ Tham gia Steam Next Fest → exposure lớn
→ Wishlist cao = signal tốt cho cả Steam lẫn Apple

Giai đoạn 3 — Early Access (Steam)
Chapter 1+2 hoàn chỉnh → Steam Early Access
→ Honest về roadmap và timeline
→ Revenue bắt đầu
→ Update dần Chapter 3, endings

Giai đoạn 4 — Full Release
Complete game 1.0
→ Full launch trên Steam
→ Mac App Store
→ Nếu tốt → Apple Arcade notice tự nhiên
```

---

### itch.io
- Free to publish
- Không cần approval — upload được ngay
- Revenue share 10% default, tự chỉnh được
- Community indie rất active, thích support solo dev
- Demo, prototype, chapter 1 đều được — không cần game hoàn chỉnh
- Hay có game jam → exposure tốt
- **Mục đích chính:** validate idea, get real feedback

### Steam
- Phí một lần: **$100** (Steam Direct fee)
- Revenue: Valve lấy 30%, developer giữ 70%
- Review/approval: 2-3 tuần
- Có **Steam Next Fest** — demo event lớn, exposure khổng lồ
- Wishlist system quan trọng — build sớm trước launch
- macOS support tốt
- Early Access cho phép launch khi chưa hoàn chỉnh — rất phổ biến với indie
- **Mục đích chính:** main revenue, reach audience rộng

### Apple Arcade
- Apple chủ động tiếp cận hoặc developer pitch trực tiếp với Apple Games team
- Không có form submit tự do như App Store
- Yêu cầu polish level cao — animation, UI, audio phải professional
- Thường yêu cầu exclusive hoặc timed exclusive
- Revenue: flat fee từ Apple, không phải per-sale
- **Mục đích chính:** dream scenario, không target ngay từ đầu

---

### Apple Arcade Fit Assessment

**Điểm mạnh:**
- Concept độc đáo, chưa có game Arcade nào làm mechanic age regression kiểu này
- German gothic pixel art visual identity rất distinct
- Narrative depth phù hợp với precedent Arcade: Creaks, Gibbon, Sayonara Wild Hearts
- Boss = bản thân → narrative và mechanic hòa làm một

**Điểm cần cải thiện:**
- Accessibility — cần tutorial smooth cho casual player
- Content volume — 3 map có thể hơi ngắn, multiple endings bù lại
- Audio quality — Suno AI free tier chưa chắc đủ chuẩn Arcade
- Writing quality — story chỉ work nếu dialogue và reveal thực sự tốt

**Path to Arcade:**
```
itch.io viral → coverage TouchArcade/Pocket Gamer
    → Apple notice hoặc developer pitch trực tiếp
    → Apple Arcade negotiation
```

---

### Steam Early Access Notes
Khi launch Early Access cần honest trong description:
- Bao nhiêu content hiện tại (ví dụ: Chapter 1, ~2 giờ gameplay)
- Roadmap rõ ràng: Chapter 2, 3, endings
- Estimate timeline
- Player indie support solo dev nếu communication tốt

---

## Map & Visual Style Decision

### Confirmed Approach
**Isometric Tactics — Final Fantasy Tactics style**
- Góc nhìn isometric 45 độ cố định
- Grid-based movement trên tiles
- Pixel art character trên isometric tilemap
- Gothic architecture có height → tầng cao/thấp ảnh hưởng gameplay

### Rendering Approach
**Three.js — True 3D Isometric** (thay Phaser.js)

Không phải fake isometric 2D — là 3D thật với camera isometric cố định:
- Tiles = `BoxGeometry` flat trong 3D space
- Character = 2D pixel art sprite billboard trong 3D scene
- Click detection = Raycaster từ camera xuống grid
- Height system tự nhiên qua y axis
- Lighting/shadow native → gothic atmosphere

```
Three.js scene
    → Camera fixed góc isometric 45°
    → Grid tiles = BoxGeometry
    → Characters = Sprite billboard
    → Click = Raycaster → tile coordinate
    → inkjs xử lý narrative logic
```

### Updated Tech Stack

| Layer | Technology | Thay đổi |
|---|---|---|
| Story/Dialogue | Ink + inkjs | Giữ nguyên |
| 3D Isometric Render | **Three.js** | Thay Phaser.js |
| Language | TypeScript | Giữ nguyên |
| Bundler | Vite | Giữ nguyên |
| macOS Packaging | Tauri | Giữ nguyên |
| Level Editor | LDtk | Giữ nguyên |
| Pixel Art | Aseprite + pixel-mcp | Giữ nguyên |

### Architecture Pattern (ECS)
Dựa trên approach từ reference — dùng Entity Component System:

```
src/
├── components/
│   ├── unit/
│   │   ├── HealthComponent.ts
│   │   ├── UnitComponent.ts
│   │   └── AgeComponent.ts       ← age bracket, frozen state
│   └── GameComponentTypes.ts
├── systems/
│   ├── SelectableSystem.ts       ← click/select unit
│   ├── MovementSystem.ts         ← grid movement
│   ├── BattleSystem.ts           ← turnbase combat
│   ├── AgeSystem.ts              ← age regression logic
│   └── DaySystem.ts              ← 40 ngày tracking
├── prefabs/
│   ├── UnitPrefabBuilder.ts
│   └── TilePrefabBuilder.ts
└── scenes/
    ├── MapScene.ts               ← isometric exploration
    ├── BattleScene.ts            ← tactical combat
    └── DialogueScene.ts          ← ink narrative
```

### Age Bracket → Isometric Combat

| Age | Movement Range | Skill Range | Special |
|---|---|---|---|
| 60+ | 2 tiles | 4 tiles | Wisdom: nhìn thấu terrain |
| 40s | 3 tiles | 3 tiles | Balanced |
| 20s | 5 tiles | 2 tiles | Rage: ignore height penalty |
| Frozen@20 | 5 tiles | 2 tiles | Vampire: không bị affect bởi terrain |

### Map Exploration vs Battle
- **Exploration map:** isometric, di chuyển tự do trên grid, tìm item
- **Battle scene:** same isometric view, switch sang tactical combat mode
- Không cần load screen khác nhau — cùng 1 scene, đổi mode

### Why Three.js Over Phaser For This Style
- Height system tự nhiên → gothic Schloss nhiều tầng
- Lighting/shadow native → atmosphere gothic không cần hack
- Depth sort tự động → không quản lý layer thủ công
- Raycaster click detection → isometric tile select chính xác
- Tradeoff: phức tạp hơn Phaser, nhưng inkjs vẫn integrate được

---

## Reference: Vibe Code Approach (từ video)

### Prompt Gốc Của Video Creator
```
# Goal
I want to create a simple real time strategy game for the web.
It is inspired by the game Command & Conquer by Electronic Arts.
Create a simple, high level game design document that describes 
the core game mechanics, controls and visuals.

# Requirements
1. Focus on the core aspects of the game, as I want to build 
   the game using AI quickly in 12 minutes.
2. This will be a 3D game made using an existing Three.js 
   game engine that I have.
```

### Phân Tích Prompt Này

**Tại sao prompt này hiệu quả:**
- Goal rõ ràng — 1 câu mô tả game
- Reference cụ thể — "inspired by Command & Conquer"
- Constraint rõ — 12 phút, web, Three.js
- Yêu cầu output cụ thể — game design document trước, không phải code ngay

**Pattern áp dụng cho Unvollendete:**
Thay vì prompt "làm game cho tôi" → prompt theo structure:
1. Goal: narrative RPG isometric, inspired by FFT + Disco Elysium
2. Reference: cụ thể từng mechanic lấy từ game nào
3. Constraint: solo dev, macOS, Three.js + inkjs
4. Output: scaffold từng phase một, không phải toàn bộ cùng lúc

---

### Workflow Vibe Code Với Claude Code

Từ video — họ dùng Three.js engine có sẵn làm base, không build từ đầu.

**Áp dụng cho Unvollendete — cần chuẩn bị:**

```
Bước 1: Tìm hoặc build Three.js isometric boilerplate
→ GitHub search: "three.js isometric tactics starter"
→ Hoặc dùng code từ video làm base

Bước 2: Có boilerplate rồi → prompt Claude Code
→ "Đọc CLAUDE.md, scaffold Phase 1 dựa trên boilerplate này"

Bước 3: Từng phase một
→ Phase 1: isometric grid + character movement
→ Phase 2: inkjs dialogue integration  
→ Phase 3: age system + skill tree
→ Phase 4: battle system
```

**Không nên:**
- Prompt toàn bộ game cùng lúc
- Bắt đầu từ zero không có boilerplate
- Mix nhiều feature trong 1 prompt

---

### Three.js Isometric Boilerplate Cần Có

Dựa trên code thấy trong video:

```typescript
// Minimum viable boilerplate cần có trước khi bắt đầu
- Three.js scene setup
- Isometric camera (OrthographicCamera, góc 45°)
- Grid tile generation (BoxGeometry)
- Raycaster click detection
- Basic unit sprite (billboard)
- ECS system cơ bản (Entity, Component, System)
```

Có thể dùng repo từ video creator làm starting point:
- Search: "12mai-rts-2" trên GitHub (tên project thấy trong terminal của video)

---

## Boilerplate Analysis — Claude Code Instructions

### Repo Gốc
folder hien tao


Repo chứa 2 project làm reference:
- **ToonShooter** — shooter style
- **Forest Census** — tactics/strategy style

---

### Hướng Dẫn Claude Code Phân Tích 2 Project

Khi bắt đầu session Claude Code, dùng prompt sau:

```
Đọc CLAUDE.md để hiểu game Unvollendete.

Sau đó phân tích 2 project trong repo này:
1. ToonShooter
2. Forest Census

Cho mỗi project, phân tích:

A. ARCHITECTURE
- Cấu trúc thư mục và file chính
- Cách setup Three.js scene và camera isometric
- ECS pattern có dùng không, nếu có thì structure thế nào
- Cách handle game loop (update, render)

B. SYSTEMS
- Input handling (click, keyboard)
- Movement system hoạt động thế nào
- Camera control
- Raycaster / tile selection

C. FIT VỚI UNVOLLENDETE
Dựa trên CLAUDE.md, đánh giá project nào phù hợp hơn để làm base cho Unvollendete:
- Isometric grid có sẵn chưa
- ECS có dễ extend không
- Có thể thêm inkjs narrative layer không
- Có thể thêm age system không
- Complexity có phù hợp solo dev không

D. RECOMMENDATION
Chọn 1 trong 2 project làm boilerplate base, giải thích lý do.
Liệt kê những gì cần giữ lại, xóa đi, và thêm mới để phù hợp với Unvollendete.
```

---

### Sau Khi Claude Code Chọn Boilerplate

Prompt tiếp theo:

```
Dựa trên analysis trên, scaffold Phase 1 của Unvollendete:

1. Giữ lại core Three.js isometric setup từ [project được chọn]
2. Xóa những gì không cần thiết
3. Thêm:
   - AgeComponent (age, bracket, isFrozen)
   - DaySystem (currentDay, mapCap, onDayEnd)
   - Basic inkjs integration (load story, show text)
4. Đảm bảo chạy được: npm install && npm run dev
```

---

### Những Gì Cần Verify Trước Khi Bắt Đầu

Verify:
- [ ] Isometric camera hoạt động đúng góc
- [ ] Click tile được detect chính xác
- [ ] Character sprite hiển thị đúng
- [ ] TypeScript build không có error
