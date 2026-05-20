# References

Tài liệu tham khảo từ 3 sample project trong [vibejam-starter-pack](https://github.com/), không phải code chạy được — chỉ đọc khi thiết kế feature mới.

## plans/
Design blueprints viết **trước** khi implement, từ TicTac (Three.js FFT-style tactics).

- `fft-portrait-turn-timeline.md` — turn order timeline với portrait, slide animation
- `fft-style-cutscene-speech-bubbles-after-intro.md` — opening cutscene dialogue system
- `full-portraits-asset-index-and-unit-portrait-wiring.md` — portrait registry + HUD wiring

Dùng khi: build DialogueScene, BattleScene HUD, cutscene system.

## learnings/
Engineering notes viết **sau** khi implement — đã trả giá để biết.

- `cutscene-dialogue-phase-input-gating-and-speaker-focus.md` — phase design, input gating, camera framing cho dialogue

Đọc trước khi tích hợp inkjs để tránh repeat mistakes (input drift, bubble tail trôi, speaker focus).

## asset_index.example.json
Schema mẫu cho sprite/portrait manifest từ TicTac. Khi build asset pipeline cho Unvollendete, adapt cấu trúc này (không copy nguyên).

## gltf-loader.snippet.ts
GLTF loader pattern + manifest resolver, extract từ Forest Census. Có cache + skeleton-aware clone. Drop in khi cần load 3D props (gothic Schloss decor).
