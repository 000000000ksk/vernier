# VERNIER Changelog

## v0.6.0 (2026-12-31)
- **Android**: `versionCode = 8` / `versionName = "0.6.0"` / `cacheEpoch = 8`
- **PWA**: `sw.js` (`CACHE_NAME = 'vernier-v060'`)
- **変更ファイル**: `sim-hs-phys.js`, `doc-hs-phys.js`, `glossary.js`, `math-ui.js`, `sw.js`, `changelog.md`
- **変更内容**:
  - Step C（高校物理パック拡充）として8単元を新規追加（高校物理計10単元・全体計21単元）：斜方投射と放物軌道、斜面と静止・動摩擦力、等速円運動と向心力、理想気体のP-V図（等温・断熱）、ドップラー効果と波面圧縮、ヤングの干渉実験、ローレンツ力と円・らせん軌道、RLC直列交流回路と共振。
  - 全新規単元に2D/3D投影・磁気スナップ臨界点・ステップ連動図解証明SVGを実装し、`glossary.js` に11語を追加（計36語）。

## v0.5.0 (2026-12-31)
- **Android**: `versionCode = 7` / `versionName = "0.5.0"` / `cacheEpoch = 7`
- **PWA**: `sw.js` (`CACHE_NAME = 'vernier-v050'`)
- **変更ファイル**: `sim-hs-math.js`, `doc-hs-math.js`, `glossary.js`, `math-ui.js`, `sw.js`, `changelog.md`
- **変更内容**:
  - Step B（高校数学パック拡充）として8単元を新規追加（高校数学計10単元・全体計13単元）：単位円と三角関数、円と直線の位置関係、指数関数と対数関数、定積分と1/6公式、漸化式と特性方程式、ベクトルの内積と正射影、複素数平面の回転と拡大、正規分布と標準化。
  - 全新規単元に2D/3D投影・磁気スナップ臨界点・ステップ連動図解証明SVGを実装し、`glossary.js` に11語を追加（計25語）。

## v0.4.2 (2026-12-31)
- **Android**: `versionCode = 6` / `versionName = "0.4.2"` / `cacheEpoch = 6`
- **PWA**: `sw.js` (`CACHE_NAME = 'vernier-v042'`)
- **変更ファイル**: `space3d.js`, `app.js`, `index.html`, `sw.js`, `sim-hs-math.js`, `doc-hs-math.js`, `sim-hs-phys.js`, `doc-hs-phys.js`, `sim-uni.js`, `doc-uni.js`, `changelog.md`（旧 `pack-*.js` を廃止）
- **変更内容**:
  - 数理シミュレーション層（`sim-*.js`）と文章・解説・図解証明層（`doc-*.js`）を単元ID結合レジストリ（`VERNIER_REGISTRY`）で完全分離。
  - 専用保守スキル `vernier-dev` および `changelog.md` による変更履歴管理を開始。

## v0.4.1 (2026-12-31)
- **Android**: `versionCode = 5` / `versionName = "0.4.1"` / `cacheEpoch = 5`
- **PWA**: `sw.js` (`CACHE_NAME = 'vernier-v041'`)
- **変更ファイル**: `space3d.js`, `app.js`, `pack-hs-phys.js`, `sw.js`
- **変更内容**:
  - 3Dカメラの変数名不一致（`yaw`/`pitch`/`tween`）および3D軸グリッド引数・2D方眼スケール参照を修正。
  - 薄肉レンズ3D表示に円形レンズ開口リングを追加。

## v0.4.0 (2026-12-31)
- **Android**: `versionCode = 4` / `versionName = "0.4.0"` / `cacheEpoch = 4`
- **変更内容**:
  - 単一HTMLからフラットファイル構成へ分割。
  - オフライン軽量数式レンダラ（`math-ui.js`：縦組み分数・根号・ベクトル）、インライン用語ポップオーバー＋横断「用語辞典」タブ（`glossary.js`）、ステップ連動ハイライト図解証明SVGを全5単元へ実装。

## v0.3.0 (2026-12-31)
- **Android**: `versionCode = 3` / `versionName = "0.3.0"` / `cacheEpoch = 3`
- **変更内容**:
  - 上部HUDの重なり解消、教科×分野カタログモーダル、モバイル3タブ（副尺・定石・基礎〜応用）および全画面解説モーダルを実装。

## v0.2.0 (2026-12-31)
- **Android**: `versionCode = 2` / `versionName = "0.2.0"` / `cacheEpoch = 2`
- **変更内容**:
  - 共通2D/3D投影エンジン（`2D` / `3D` / `FIT`）、指オフセット照準線、2Dパン・3Dオービット・ピンチズーム・ダブルタップ復帰、副尺レンジズーム（`×0.1`）、`VERNIER_API` を追加。

## v0.1.0 (2026-12-31)
- **Android**: `versionCode = 1` / `versionName = "0.1.0"` / `cacheEpoch = 1`
- **変更内容**:
  - 初期プロトタイプ5単元（2次関数・3次関数・薄肉レンズ・減衰振動・2×2行列）、GitHub Pages公開、Android WebViewラッパーとGitHub Actions固定署名鍵APKビルドを構築。
