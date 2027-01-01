## v1.9.1 (2027-01-01)
- **変更ファイル**: `index.html`, `vernier.css`, `app.js`, `scanner.js`, `sw.js`, `app/build.gradle.kts`, `MainActivity.kt`, `changelog.md`
- **単元ページからのワンタップ単元クイズ導線**: 操作盤（`#btnStageModQuiz`）・ミッション帯（`.mission-quiz-btn`）・定石帳面（`#btnGuideModQuiz`）・解説シート末尾（`.mod-quiz-cta`）のすべてに現在単元の進捗バッジ `(cleared/total)` 付きワンタップボタンを配置。回答後もリアルタイム更新。
- **教科別ヒートマップ対応**: カタログの `数学`・`物理`・`大学` タブにも教科単位の達成率バー・未挑戦/苦手/実技残チップ・タップ移動可能なマス目ヒートマップを表示。あわせてクイズ一覧側の実技残カウント参照キーのズレ（`vernier_missions_v1` → `vernier-mission-cleared`）を修正。
- **クイズ 1 周完了リザルト画面**: 単元別・未挑戦・苦手・復習の無限ループを廃止し、1 周終了時にスコア・正答率バー・○/×ドット・間違えた問題一覧・`間違えた N 問だけ解き直す`・`次の単元へ進む`・`もう一度 1周する` を備えたリザルトカードを表示（`すべて` タブは 10 問 1 セット＋`次の 10 問へ進む` で区切り）。
- **実技ミッション（図解）クリア演出強化**: 初回クリア時に盤面中央上部への計器風クリアバナー表示（2.6 秒）、盤面枠のエメラルド発光パルス、Web Audio 上昇 3 音チャイム＋触覚バイブレーション、ミッション帯のクリア配色＋単元クイズ誘導ボタンを追加。
- **Android / PWA 同期**: `sw.js` `vernier-v1910` / `versionCode = 30` / `versionName = "1.9.1"` / `cacheEpoch = 30`。

# VERNIER Changelog

## v1.9.0 (2027-01-01)
- **変更ファイル**: `sim-bridge.js` (新規), `doc-bridge.js` (新規), `index.html`, `sw.js`, `math-ui.js`, `foundations.js`, `formula-guide.js`, `missions-templates.js`, `quiz-bank-extra.js`, `app/build.gradle.kts`, `MainActivity.kt`
- **変更内容**:
  - **成り立ち・基礎ブリッジ 8 単元パックを追加（全 66 → 74 単元）**:
    - 高校数学 4 単元：`sets_logic`（集合と命題・必要十分条件）、`deriv_origin`（微分係数と導関数の成り立ち：割線→接線）、`integ_origin`（定積分と面積の成り立ち：微積分学の基本定理）、`counting_pc`（場合の数：順列 P・組合せ C・重複順列 一発比較）。
    - 高校物理 4 単元：`kinematics_vt`（等加速度運動と v-t グラフの成り立ち）、`force_balance`（力の分解・つり合いと作用反作用）、`work_energy`（仕事・運動エネルギー・位置エネルギーの成り立ち）、`ohm_kirchhoff`（オームの法則・直列並列とキルヒホッフ：電位マップ）。
  - 全 8 単元へ 2D/3D シミュレーション、超基礎カード (`foundations.js`)、主公式パーツ解剖＆1 行検算 (`formula-guide.js`)、3 ステップ図解証明、実技ミッション・答案の型・1 分ドリル (`missions-templates.js`)、逆引きクイズ各 3 問（計 +24 問 → **全 222 問**）を完全搭載。
- **Android / PWA 同期**: `sw.js` (`vernier-v1900`, `sim-bridge.js`/`doc-bridge.js` 追加) / `versionCode = 29` / `versionName = "1.9.0"` / `cacheEpoch = 29`

## v1.8.6 (2027-01-01)
- **変更ファイル**: `index.html`, `scanner.js`, `app.js`, `vernier.css`, `sw.js`, `app/build.gradle.kts`, `MainActivity.kt`
- **変更内容**:
  - **ヒートマップ＆クイズ単元一覧からのワンタップジャンプ (`app.js`, `scanner.js`, `index.html`)**: カタログ内ヒートマップのマス（`.heat-cell`）タップで即座に対象単元へ移動できるよう修正。さらにクイズモーダル内に「未挑戦」「単元一覧」タブを新設し、単元行タップでその単元の未回答・苦手問題から直接開始できる動線を実装。
  - **100% までの不足分をユニーク制覇ベースで明示 (`scanner.js`, `app.js`, `vernier.css`)**: クイズ完全制覇プログレスバー（`Y/198問`）とタップ可能な不足チップ（`未挑戦 A問` / `苦手 B問` / `実技残 C単元`）をクイズ一覧・カタログ双方へ搭載し、各単元も `2/3・残1`・`苦手1`・`実技未` で不足要素を可視化。
  - **起動時の前回画面自動復元 (`app.js`)**: 単元・タブ（副尺/定石/基礎〜応用）・2D/3D 表示状態を `localStorage`（`vernier_last_state_v1`）へ自動保存し、次回起動時に 2 次関数へリセットせず前回の続きから開くよう修正。
- **Android / PWA 同期**: `sw.js` (`vernier-v1860`) / `versionCode = 28` / `versionName = "1.8.6"` / `cacheEpoch = 28`

## v1.8.5 (2027-01-01)
- **変更ファイル**: `formula-guide.js` (新規), `index.html`, `app.js`, `vernier.css`, `math-ui.js`, `doc-math-ia.js`, `doc-math-iib.js`, `doc-phys-mech.js`, `doc-phys-wave-thermo.js`, `doc-phys-em-atom.js`, `sw.js`, `app/build.gradle.kts`, `MainActivity.kt`
- **変更内容**:
  - **主公式のパーツ解剖＆1行数値検算カード (`formula-guide.js`, `app.js`, `vernier.css`)**: 全 66 単元へ「主公式 1 本＋各記号の意味・増減の効き方（3〜4 項目）＋暗算できる 1 行検算例」を独立ファイルで追加し、`02` と `03` の間へ琥珀アクセントのカードとして統合表示。
  - **図解証明の式変形ブリッジ強化 (`doc-*.js`)**: 2 ステップのみだった 13 単元（`prob_bayes`, `prob_markov`, `collision_e`, `moving_wedge`, `two_body_spring`, `shm_three_types`, `heat_engine`, `standing_wave`, `refraction_prism`, `coulomb_field`, `capacitor_dc`, `photoelectric_bohr`, `cap_switch`）をすべて 3 ステップへ拡充し、式変形の理由とつなぎを明記。全 66 単元で最小 3 ステップ以上を達成。
  - **`math-ui.js` 記号拡張**: `\left|`, `\right|`, `\sim`, `\neq`, `\ge`, `\gcd`, `\infty`, `\hat{}`, `\,` を追加対応。
- **Android / PWA 同期**: `sw.js` (`vernier-v1850`, `./formula-guide.js` 追加) / `versionCode = 27` / `versionName = "1.8.5"` / `cacheEpoch = 27`

## v1.8.0 (2027-01-01)
- **変更ファイル**: `scanner.js`, `quiz-bank-extra.js`, `index.html`, `doc-math-ia.js`, `doc-math-iib.js`, `doc-math-iiic.js`, `doc-phys-mech.js`, `doc-phys-wave-thermo.js`, `doc-phys-em-atom.js`, `plotter.js`, `sw.js`, `app/build.gradle.kts`, `MainActivity.kt`
- **変更内容**:
  - 逆引きクイズの選択肢を毎回 Fisher-Yates シャッフルで出題するよう改修 (`scanner.js`)。元インデックスを `data-qopt` に保持し正誤判定・ハイライトを100%整合。
  - 2問のみだった30単元へ各1問を追加し、全66単元を3問以上・合計198問へ完全化 (`quiz-bank-extra.js`, `index.html`)。あわせて既存クイズの盤面実演パラメータ不整合（`normal_dist`, `exp_log`, `circular_motion`）も修正。
  - 解説が薄かった初期17単元（`normal_dist`, `trig_circle`, `circle_line`, `exp_log`, `integral_area`, `sequence_rec`, `vector_dot`, `complex_rot`, `projectile`, `slope_friction`, `circular_motion`, `pv_gas`, `doppler_wave`, `young_slit`, `lorentz_mag`, `rlc_ac`, `custom_plot`）を底上げし、全単元で `basics >= 3`・本質解説拡充・`pitfalls >= 2`・`apply >= 2` を達成。
- **Android / PWA 同期**: `sw.js` (`vernier-v1800`) / `versionCode = 26` / `versionName = "1.8.0"` / `cacheEpoch = 26`

## v1.7.2 (2027-01-01)
- **Android**: `versionCode = 25` / `versionName = "1.7.2"` / `cacheEpoch = 25`
- **PWA**: `sw.js` (`CACHE_NAME = 'vernier-v1702'`)
- **変更ファイル**: `doc-math-ia.js`, `doc-math-iib.js`, `doc-math-iiic.js`, `doc-phys-mech.js`, `doc-phys-wave-thermo.js`, `doc-phys-em-atom.js`, `quiz-bank-extra.js`, `math-ui.js`, `sw.js`, `app/build.gradle.kts`, `MainActivity.kt`, `changelog.md`
- **変更内容**:
  - **単一バックスラッシュ起因の数式崩れ（全54箇所）を一括修正**: JS 文字列リテラル内で単一バックスラッシュ記述になっていた `\frac`・`\vec`・`\sqrt`・`\log` が制御文字や文字欠け（`rac{π}{ω}`, `ec{a}`, `sqrt{LC}` 等）になっていた 7 ファイル 54 箇所をすべて正規の二重バックスラッシュへ修正。
  - **上付き表記のカバレッジ拡張 (`math-ui.js`)**: `|\vec{OC}|^2` や `PV^γ` のような絶対値記号直後およびギリシャ文字の上付き変換に対応。
  - **全件ランタイム再監査**: 全66単元・168クイズ・148用語・66超基礎・66ミッション・66ドリルで制御文字・壊れたLaTeX・未変換コマンド・意図しない生ハット記号がすべて 0 件であることを確認。

## v1.7.1 (2027-01-01)
- **Android**: `versionCode = 24` / `versionName = "1.7.1"` / `cacheEpoch = 24`
- **PWA**: `sw.js` (`CACHE_NAME = 'vernier-v1701'`)
- **変更ファイル**: `vernier.css`, `math-ui.js`, `doc-math-iib.js`, `doc-math-iiic.js`, `sim-math-iiic.js`, `foundations.js`, `sw.js`, `app/build.gradle.kts`, `MainActivity.kt`, `changelog.md`
- **変更内容**:
  - **単元タイトル＆定石見出しの書体統一 (`vernier.css`)**: `.lesson-title` と `.guide-pattern` のみ明朝体 (`--font-serif`) になっていた箇所を他のUIと同じゴシック体 (`--font-sans`) へ統一。
  - **分数・根号の字形とベースライン揃え改善 (`vernier.css`)**: `.m-frac` / `.m-sqrt` のフォントを `inherit` へ変更して分数内外での `φ`・`ω` 等の字形ズレを解消し、`vertical-align: -0.38em` と `sup`/`sub` 行間補正で分数バーと `=`・`−` の高さズレを修正。
  - **数式表記の自動正規化 (`math-ui.js`, `doc-*.js`, `foundations.js`)**: `e^x`・`log_a`・`Q_1` など単一文字の上付き／下付き、および `f'(x)` / `f"(x)` のプライム記号を自動で整形し、`π/2` と縦組み分数の混在を解消。

## v1.7.0 (2027-01-01)
- **Android**: `versionCode = 23` / `versionName = "1.7.0"` / `cacheEpoch = 23`
- **PWA**: `sw.js` (`CACHE_NAME = 'vernier-v1700'`, `foundations.js` 追加)
- **変更ファイル**: `foundations.js` (新規), `glossary.js`, `sim-math-ia.js`, `doc-math-ia.js`, `sim-phys-mech.js`, `doc-phys-mech.js`, `sim-phys-wave-thermo.js`, `doc-phys-wave-thermo.js`, `quiz-bank-extra.js`, `missions-templates.js`, `app.js`, `vernier.css`, `index.html`, `sw.js`, `app/build.gradle.kts`, `MainActivity.kt`, `changelog.md`
- **変更内容**:
  - **超基礎レイヤー「00 / そもそも何？（1行たとえ＆前提ことば）」を全66単元へ実装 (`foundations.js`, `app.js`, `vernier.css`)**: 公式に入る前の直感的な1行たとえ・盤面で見るポイント・タップで開く前提用語リンクを全単元の解説冒頭へ配置。
  - **基礎用語辞典を 100語 → 148語へ大幅拡充 (`glossary.js`)**: 関数・変数と定数・傾きと切片・値域・因数分解・三角比・単位円・ベクトルとスカラー・極限・微分係数・不定積分と定積分・四分位数・箱ひげ図・五心・オイラー線・接弦定理・方べきの定理・位置/変位/距離・速度と速さ・加速度・運動方程式・垂直抗力・張力・仕事とエネルギー・縦波と横波・密と疎・腹と節・開管と閉管・単振動・復元力・電場と電位・オームの法則など48語を追加（既存重複2語も整理）。
  - **図解で一発比較できる新6単元を追加（60 → 66単元）**: 数学3単元（三角形の五心とオイラー線・円の定理一発統合［円周角/接弦/方べき］・代表値と箱ひげ図）＋物理3単元（縦波と横波の変換［密・疎］・弦 vs 開管 vs 閉管の気柱共鳴・3種の単振動周期比較［水平/鉛直/単振り子］）。各単元に2D/3D描画・定石・図解証明・落とし穴・盤面ミッション・3行答案の型・1分実戦ドリル・逆引きクイズ3問（計168問）を完全統合。

## v1.6.0 (2026-12-31)
- **Android**: `versionCode = 22` / `versionName = "1.6.0"` / `cacheEpoch = 22`
- **PWA**: `sw.js` (`CACHE_NAME = 'vernier-v1600'`)
- **変更ファイル**: `index.html`, `vernier.css`, `app.js`, `scanner.js`, `missions-templates.js`, `sw.js`, `app/build.gradle.kts`, `MainActivity.kt`, `changelog.md`
- **変更内容**:
  - **上下・左右ペイン境界のドラッグ調整 (`#paneSplitter`)**: 盤面と操作パネルの境界を 25%〜75% の範囲で自由にドラッグ移動可能にし、ダブルタップで標準比率へ復帰、`localStorage` (`vernier-split-m` / `vernier-split-d`) へ永続化、リサイズに連動して Canvas を即時再描画。
  - **単元別クイズ＆続きから再開・未解答優先 (`scanner.js`, `index.html`, `app.js`)**: クイズモーダルに「この単元 (n)」フィルタを新設し、定石タブ・解説タブから 1 タップで開ける「この単元のクイズを解く →」導線を追加。フィルタ/単元ごとの進捗を `vernier-quiz-session-v1` に保存して「・続き」から再開でき、出題順は「未解答 → 誤答/Box0 → 解答済み（古い順）」の優先順で自動整列、「シャッフル / 最初から」ボタンで任意のやり直しに対応。
  - **1分実践ミニ演習 (`VERNIER_DRILLS`, 全60単元)**: 各単元の「05 / 応用の仕方・盤面実験」直下に、きれいな数値で即暗算・即確認できる実践問題60問を内蔵。インラインの答え・解説トグルと、問題の条件を盤面へそのまま再現する「盤面で再現」ボタンを実装。

## v1.5.2 (2026-12-31)
- **Android**: `versionCode = 21` / `versionName = "1.5.2"` / `cacheEpoch = 21`
- **PWA**: `sw.js` (`CACHE_NAME = 'vernier-v1502'`)
- **変更ファイル**: `vernier.css`, `sw.js`, `app/build.gradle.kts`, `MainActivity.kt`, `changelog.md`
- **変更内容**:
  - **スマホ上部バーの単元名幅を拡大**：520px未満の画面幅でアイコンボタン群と余白を精密に詰め、単元タイトル表示幅を約 +56px 拡張。
  - **盤面下部ヒント帯のスリム化**：`.drag-hint` と `2D/3D/FIT` ボタンを下端へ寄せて薄型・半透明化し、グラフ下部の `MIN` / `頂点` ラベルとの干渉を軽減。
  - **全画面モーダルの没入感改善**：`.modal-backdrop` にぼかし暗幕（`backdrop-filter: blur(4px)`）と濃度調整を加え、`.modal-sheet` の最大高さを `92dvh` へ拡張。

## v1.5.1 (2026-12-31)
- **Android**: `versionCode = 20` / `versionName = "1.5.1"` / `cacheEpoch = 20`
- **PWA**: `sw.js` (`CACHE_NAME = 'vernier-v1501'`)
- **変更ファイル**: `app.js`, `doc-math-ia.js`, `doc-math-iib.js`, `doc-math-iiic.js`, `doc-phys-mech.js`, `doc-phys-wave-thermo.js`, `doc-phys-em-atom.js`, `sw.js`, `app/build.gradle.kts`, `MainActivity.kt`, `changelog.md`
- **変更内容**:
  - **カタログモーダル開閉修正 (`app.js`)**: ヒートマップ生成時の変数名誤記 (`cartridges.length` → `CARTRIDGES.length`) による `ReferenceError` を修正し、上部単元トリガーから全60単元カタログ＆60セル習熟ヒートマップが確実に開くよう復旧。
  - **新10単元の「定石」タブ構造統一 (`doc-*.js`)**: 新規10単元の定石定義キー (`strategy`/`presets`/`checklist`) を正規スキーマ (`guide`/`triggers`/`steps`) へ統一し、全60単元で定石・プリセット・手順が表示・反映されることを DOM シミュレーションで検証。

## v1.5.0 (2026-12-31)
- **Android**: `versionCode = 19` / `versionName = "1.5.0"` / `cacheEpoch = 19`
- **PWA**: `sw.js` (`CACHE_NAME = 'vernier-v1500'`)
- **変更ファイル**: `sim-math-ia.js`, `doc-math-ia.js`, `sim-math-iib.js`, `doc-math-iib.js`, `sim-math-iiic.js`, `doc-math-iiic.js`, `sim-phys-mech.js`, `doc-phys-mech.js`, `sim-phys-wave-thermo.js`, `doc-phys-wave-thermo.js`, `sim-phys-em-atom.js`, `doc-phys-em-atom.js`, `glossary.js`, `quiz-bank-extra.js`, `missions-templates.js`, `index.html`, `app.js`, `sw.js`, `app/build.gradle.kts`, `MainActivity.kt`, `changelog.md`
- **変更内容**:
  - **60単元・完全版達成（入試コア10単元を追加）**: 数学5単元（2次方程式の解の配置・データの分析と相関係数r/外れ値・三角関数の合成・母比率の信頼区間と仮説検定・凹凸と接線/割線による不等式評価）および物理5単元（鉛直面内の円運動と糸がたるむ瞬間・薄膜干渉とくさび形空気層・非線形抵抗と負荷直線・自己誘導とRL回路の過渡現象・ボーアの水素原子モデルと半減期）を 2D/3D 描画・ステップ連動図解証明SVG・落とし穴2件・応用プリセット2件付きで実装。
  - **用語辞典 100 語・逆引きクイズ 150 問・盤面ミッション＆答案の型 60 単元**: 新10単元に対応する20語（計100語）、30問（計150問）、10ミッション＆3行答案テンプレート（計60単元）を完全統合。
  - **自動検証ゲート**: 全23 JS 構文検査、60単元×2D/3D描画（NaN=0・エラー0）、全100用語リンク整合性、未変換LaTeX=0、全60ミッション初期未達＆解答達成を確認。

## v1.4.0 (2026-12-31) — Phase 4: 弱点ヒートマップ＆今日の復習モード（簡易SRS）完成
- **簡易SRS・今日の復習モード (`scanner.js`, `index.html`)**: 4段階ライトナー方式（誤答→即時 / 正解→1日後→3日後→7日後）の復習スケジュールを `vernier-quiz-stats` へ追加。クイズモーダルに「今日の復習」タブを新設し、誤答・期限到来・未挑戦の問題を優先して最大10問を自動選出。
- **全50単元 弱点ヒートマップ＆習熟バッジ (`app.js`, `vernier.css`)**: カタログ上部に「実技達成数・クイズ累計正解数・要復習単元数」と50マスの習熟ヒートマップ（朱=弱点 / 琥珀=学習中 / シアン=習得・実技済 / 灰=未挑戦）を新設。各マスをタップして該当単元へ直接ジャンプ可能。各単元カードにも正答率・実技済バッジと弱点ハイライトを表示。
- **定石タグ表記の軽微修正 (`app.js`)**: `#` 付きのタグが `##` と二重表示されないよう正規化。
- **キャッシュ・Android更新**: Service Worker を `vernier-v1400`（全25フラットファイル）へ更新、Android 版を `versionCode = 18` / `versionName = "1.4.0"` / `cacheEpoch = 18` へ更新。

## v1.3.0 (2026-12-31) — Phase 3: 全50単元 盤面実技ミッション＆答案の型（入試記述3行テンプレート）
- **盤面実技ミッション 50課題実装 (`missions-templates.js`, `index.html`, `app.js`, `vernier.css`)**: 全50単元に副尺を操作して臨界条件・特定現象を再現するハンズオン課題を追加。達成時に光学シアンへ点灯し、`localStorage`（`vernier-mission-cleared`）へ進捗 `X/50` を自動保存。折りたたみ式のヒント機能付き。
- **06 / 答案の型（入試記述3行テンプレート）追加 (`missions-templates.js`, `app.js`)**: 全50単元の解説モーダル末尾に「①設定宣言 → ②立式・法則適用 → ③結論・検算」の3行記述テンプレートを新設し、紙の問題集演習へそのまま持ち帰れる構成へ拡張。
- **臨界バッジ互換修正 (`app.js`)**: `updateHUD()` が `crit.label` と `crit.text` の両形式を表示できるよう統一し、全50単元で盤面上の臨界点バッジが確実に点灯するよう改善。
- **自動検証ゲート**: 全50ミッションの初期未達成（自動クリア 0件）・範囲内到達可能（50/50達成確認）、全50テンプレートの数式変換エラー 0件を確認。
- **キャッシュ・Android更新**: Service Worker を `vernier-v1300`（全25フラットファイル、`missions-templates.js` 追加）へ更新、Android 版を `versionCode = 17` / `versionName = "1.3.0"` / `cacheEpoch = 17` へ更新。

## v1.2.0 (2026-12-31) — Phase 2: 入試「複合定番」8単元追加（全50単元・80語・120問）
- **高校数学・複合定番 4単元追加 (`sim/doc-math-iib.js`, `sim/doc-math-iiic.js`)**: `prob_markov`（確率漸化式・状態遷移と定常分布）、`cubic_tangents`（3次曲線への接線の本数と領域）、`complex_apollonius`（複素数平面・アポロニウスの円と垂直二等分線）、`riemann_sum`（区分求積法と積分不等式評価）を追加。
- **高校物理・複合定番 4単元追加 (`sim/doc-phys-mech.js`, `sim/doc-phys-em-atom.js`)**: `inertial_force`（慣性力と見かけの重力・台車系／地上系切替）、`moving_wedge`（動く台の上の小物体・運動量保存＋エネルギー保存複合）、`two_body_spring`（2物体ばね単振動・換算質量と重心系）、`cap_switch`（コンデンサーのスイッチ切替・孤立導体の電荷保存とジュール熱収支）を追加。
- **用語辞典・逆引きクイズ・カタログ拡充 (`glossary.js`, `quiz-bank-extra.js`, `index.html`)**: 重要用語16語を追加（計80語）、逆引きクイズ20問を追加（計120問）、カタログの定石タグへ `#確率漸化式`, `#アポロニウス`, `#スイッチ切替`, `#慣性力` を追加。
- **自動検証ゲート**: 全50単元の HTML 出力 `undefined`/`NaN`/未変換LaTeX 0件、全80用語リンク欠損 0件、全120問数式変換 0エラー、全50単元 2D/3D 描画 `NaN: 0` を確認。
- **キャッシュ・Android更新**: Service Worker を `vernier-v1200`（全24フラットファイル）へ更新、Android 版を `versionCode = 16` / `versionName = "1.2.0"` / `cacheEpoch = 16` へ更新。

## v1.1.0 (2026-12-31) — Phase 1: 後半20単元の品質底上げ・全42単元均一化
- **図解証明SVGの高密度化 (`doc-math-ia/iib/iiic.js`, `doc-phys-mech/wave-thermo/em-atom.js`)**: Step F（数学10単元）・Step G（物理10単元）の計20単元の図解SVGをすべて再設計。補助線・矢印・寸法ラベル・色分けレイヤーを初期22単元並みの密度へ引き上げ、`volume_rot` / `heat_engine` / `standing_wave` で重複していた `data-hl` をステップ固有IDへ分離。
- **落とし穴・盤面実験の拡充統一**: 全20単元の「よくある落とし穴（`pitfalls`）」を 2件構成＋`×` / `○` 統一記法へ拡充し、「盤面実験（`apply`）」も全20単元で標準ケース vs 臨界・例外ケースの 2件構成へ統一（全パラメータのキー・範囲を自動検証済み）。
- **スマホ縦画面ラベル見切れ修正 (`sim-phys-mech.js`)**: `collision_e` の `BEFORE` / `AFTER` ラベルが幅 340px 縦画面で左端に見切れる問題を修正。
- **自動検証ゲート**: 全42単元の HTML 出力 `undefined`/`NaN`/未変換LaTeX 0件、全20単元の `data-hl` 重複・欠損 0件、`pitfalls >= 2` / `apply >= 2` / `apply.params` 範囲内 100%、全42単元 2D/3D 描画 `NaN: 0` を確認。
- **キャッシュ・Android更新**: Service Worker を `vernier-v1100`（全24フラットファイル）へ更新、Android 版を `versionCode = 15` / `versionName = "1.1.0"` / `cacheEpoch = 15` へ更新。

## v1.0.1 (2026-12-31) — 解説モーダル20単元スキーマ完全修正・二重防御・HTML自動検証ゲート
- **追加20単元の解説スキーマ完全補完 (`doc-math-ia/iib/iiic.js`, `doc-phys-mech/wave-thermo/em-atom.js`)**: Step F（高校数学10単元）および Step G（高校物理10単元）の計20単元で `basics` を `sym`/`text` へ統一し、欠落していた `essence`（02 概念の本質）、`proof.title`（03 図解見出し）、`proof.steps[].label`（ステップボタン名）、`apply[].title` / `apply[].action`（05 応用見出し・実験ボタン名）をすべて単元固有の内容で補完。
- **描画層の防御フォールバック＆ハイライト厳密化 (`app.js`)**: `buildLessonInnerHtml` / `renderProofHtml` に `b.sym || b.term`・`st.label`・`ap.title || ap.head`・`ap.action` のフォールバックと空セクション非表示ガードを追加。`bindProofHighlight` の `data-hl` 判定を配列／文字列両対応の完全一致へ改善。
- **数式スペース整形 (`math-ui.js`)**: `\cap` / `\cup` 前後の不要な半角スペースを整理し、`P(A∩B)` 等の集合記法が崩れずに描画されるよう調整。
- **厳格HTML自動検証ゲート**: 全42単元の `buildLessonInnerHtml` 出力HTMLに `undefined` / `NaN` / 未変換LaTeX / 空欄が **0件**、全42単元 2D/3D 描画 `NaN: 0`、全64用語リンク欠損 `0` を確認。
- **キャッシュ・Android更新**: Service Worker を `vernier-v1001`（全24フラットファイル）へ更新、Android 版を `versionCode = 14` / `versionName = "1.0.1"` / `cacheEpoch = 14` へ更新。

## v1.0.0 (2026-12-31) — Step H: 逆引きクイズ100問完成・シャッフル機能・全42単元最終監査
- **逆引きクイズ100問化 (`quiz-bank-extra.js`)**: 全42単元を横断する入試頻出・臨界条件の追加58問を登録し、既存42問と合わせて**ちょうど100問**を達成。すべて「盤面で実演する」ボタンで該当単元・臨界パラメータへ即座に遷移可能。
- **クイズシャッフル機能＆UI完成 (`scanner.js`, `index.html`, `vernier.css`)**: クイズモーダルにシャッフルボタンを追加。カタログタイトルに総数表示（42単元・64語）、クイズタイトルに総数表示（全100問）を明記。`math-ui.js` に `\lim` 変換を追加。
- **最終品質監査**: Node VM にて全42単元の 2D/3D 描画（`NaN: 0`）、全64用語のリンク整合（欠損 `0`）、全100問・全解説の数式変換（未変換バックスラッシュ `0`）を確認。
- **キャッシュ・Android更新**: Service Worker を `vernier-v1000`（全24フラットファイル）へ更新、Android 版を `versionCode = 13` / `versionName = "1.0.0"` / `cacheEpoch = 13` へ更新。

## v0.10.0 (2026-12-31) — Step G: 高校物理・残り10単元フル実装（高数20＋高物20・全42単元）
- **力学 3単元追加 (`sim/doc-phys-mech.js`)**: `collision_e`（2体衝突・運動量保存と反発係数 e・エネルギー損失バー）、`rigid_torque`（剛体のつり合い・力のモーメントと先滑り／先倒れ判定）、`kepler_orbit`（万有引力とケプラーの法則・面積速度一定）を追加。
- **熱・波動 3単元追加 (`sim/doc-phys-wave-thermo.js`)**: `heat_engine`（熱サイクルと熱効率 e = W/Q_in）、`standing_wave`（定常波・弦／開管／閉管の固有振動）、`refraction_prism`（屈折の法則・全反射と臨界角）を追加。
- **電磁気・原子 4単元追加 (`sim/doc-phys-em-atom.js`)**: `coulomb_field`（電場・電気力線と3D等電位面地形）、`capacitor_dc`（コンデンサーとRC過渡現象・時定数 τ = RC）、`faraday_emi`（電磁誘導・導体棒レールと終端速度）、`photoelectric_bohr`（光電効果・仕事関数と限界振動数 ν₀）を追加。
- **用語辞典・数式記法・クイズ拡充**: 物理用語14語追加（計64語）、分散クイズ10問追加（計42問）、`math-ui.js` に `\sum` → `Σ` を追加、カタログの定石タグチップに `#滑るか倒れるか`, `#全反射`, `#電磁誘導`, `#光電効果` を追加。
- **キャッシュ・Android更新**: Service Worker を `vernier-v100` へ更新、Android 版を `versionCode = 12` / `versionName = "0.10.0"` / `cacheEpoch = 12` へ更新。

## v0.9.0 (2026-12-31) — Step F: 高校数学・残り10単元フル実装（高数20単元・全32単元）
- **数I・A 3単元追加 (`sim/doc-math-ia.js`)**: `trig_triangle`（正弦・余弦定理と外接円／内接円）、`prob_bayes`（条件付き確率・ベイズ更新の面積図）、`integer_euclid`（ユークリッド互除法の長方形正方形分割・1次不定方程式）を追加。
- **数II・B 2単元追加 (`sim/doc-math-iib.js`)**: `linear_prog`（領域と最大最小・線形計画法と傾き比較）、`locus_envelope`（軌跡と通過領域・包絡線と3D線織面）を追加。
- **数III・C 5単元追加 (`sim/doc-math-iiic.js`)**: `limit_squeeze`（極限・はさみうちの原理）、`param_curve`（サイクロイド・リサージュと速度ベクトル）、`volume_rot`（回転体の体積・3D円盤スライス）、`conic_sections`（2次曲線と離心率 e による連続変形）、`space_vector`（空間ベクトル・平面の方程式と距離の3D表示）を追加。
- **用語辞典・数式記法・クイズ拡充**: 数学用語14語追加（計50語）、分散クイズ10問追加（計32問）、`math-ui.js` に `\cap` / `\cup` / `\cdot` / `\bar{}` を追加、カタログの定石タグチップに `#通過領域`, `#離心率`, `#法線ベクトル` を追加。
- **キャッシュ・Android更新**: Service Worker を `vernier-v090` へ更新、Android 版を `versionCode = 11` / `versionName = "0.9.0"` / `cacheEpoch = 11` へ更新。

## v0.8.0 (2026-12-31) — Step E: 40単元体制リファクタ・定石逆引き検索・分散クイズ基盤
- **分野別ファイル分割（12ファイル体制）**: `sim-hs-math.js` / `doc-hs-math.js` / `sim-hs-phys.js` / `doc-hs-phys.js` を `sim/doc-math-ia.js`, `iib.js`, `iiic.js` および `sim/doc-phys-mech.js`, `wave-thermo.js`, `em-atom.js` の12ファイルへ無劣化分割。今後の数IA〜IIIC・物理全分野拡張に備えた保守構造へ移行。
- **カタログ検索＆定石タグ逆引き (`index.html`, `app.js`, `vernier.css`, `space3d.js`)**: カタログモーダルにインクリメンタル検索バーと人気定石タグ（`#軸が動く`, `#極値`, `#1/6公式`, `#摩擦`, `#干渉`, `#共振`, `#虚像`, `#行列式`）を追加。全22単元へ定石タグを付与し、単元・定石・用語辞典を横断検索可能に拡張。
- **分散クイズ基盤＆苦手問題トラッキング (`space3d.js`, `scanner.js`, 各 `doc-*.js`)**: `VERNIER_REGISTRY.registerQuiz` / `getQuizzes` を導入し、クイズを各単元ファイル側へ分散登録（12問→全22単元網羅の22問へ拡充）。分野フィルタ（すべて／高校数学／高校物理／大学・自由／苦手）と連続正解・苦手問題の端末内保存 (`vernier-quiz-stats`) を追加。
- **キャッシュ・Android更新**: Service Worker を `vernier-v080` へ更新（全23フラットファイル構成）、Android 版を `versionCode = 10` / `versionName = "0.8.0"` / `cacheEpoch = 10` へ更新。

## v0.7.0 (2026-12-31) — Step D: 汎用数式プロッター・カメラ/写真OCR・逆引きクイズ
- **新規モジュール (`plotter.js`)**: `eval` を使わない安全な再帰下降数式パーサ (`VernierExpr`) と自由解析カートリッジ `custom_plot` (`y = f(x; a, b, c)`) を追加。2D 曲線と 3D `a` 軸スライス曲面に対応し、全22単元構成へ拡張。
- **カメラ/写真OCR＆オフライン式ルーター (`scanner.js`, `index.html`, `vernier.css`)**: ヘッダーに撮影・式入力モーダル (`#scanModal`) を追加。APIキー不要のオフライン数式パーサ（レンズ公式・2次関数頂点形・任意式 `f(x; a,b,c)` の自動振り分け＋プリセットチップ）に加え、端末内保存の Gemini API キー (`gemini-2.5-flash`) によるカメラ/写真数式OCRに対応。
- **逆引きクイズ (`scanner.js`, `index.html`, `vernier.css`)**: ヘッダーに逆引きクイズモーダル (`#quizModal`) を追加。数理・物理・線形代数の全12問を数式レンダリング付きで出題し、解説から「盤面で実演する」ボタンで対象単元・臨界パラメータへ即座に遷移可能。
- **数式記法・基盤更新 (`math-ui.js`, `app.js`, `sw.js`, Android)**: `math-ui.js` に `\in` → `∈` 変換を追加、`VERNIER_API.loadPayload` で `payload.expr` を直接反映可能に拡張。Service Worker を `vernier-v070` へ更新、Android 版を `versionCode = 9` / `versionName = "0.7.0"` / `cacheEpoch = 9` へ更新。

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
