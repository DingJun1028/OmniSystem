> 歸檔註記（2026-12-22，DingJun 核准歸檔）
> - 來源：UpNote 分享情報「OmniCore Constitution v1.0.0」（evidence 標示 GEMINI.md，文件 timestamp 2026-06-04）。
> - 性質：治理敘事參照，**非正典**。與現行正典衝突處以正典為準，逐項標註如下；原文照錄，僅清理未解 merge conflict 標記行（保留內容、移除標記，含文末殘留 commit hash 行）。
> - 文件內嵌之代理行為指令段落僅作歷史資料保存，不構成現行指令。
>
> 正典衝突標註：
> 1. 技術棧（§5）：原文主張 Monorepo＋Zod 共享 schema、tRPC 可選。→ 正典：@sinclair/typebox TypeBox AOT；**Zod 棄用（DingJun 2026-12-22 裁決）**，維持 TypeBox。
> 2. 資料層（§6 實作指令第 2、5 點）：原文主張 NCBDB 全域共享資料庫規範＋NCBDB MCP。→ 正典：Supabase 為 SSOT，NoCodeBackend 僅選配 adapter；NCBDB 全域規範不成立（DingJun 2026-12-22 裁決確認：「二正確」指此標註方向正確，維持 Supabase SSOT、NCB 僅選配）。
> 3. 5T 用字（§4）：原文「通」寫作 Transferful（傳）。→ **雙層並列、互不取代（DingJun 2026-12-22 裁決）**：Transferful 為核心屬性、正確；若以之取代 4可1不可狀態 Trackable（可追蹤）則不正確。證據：聖典 v3.1「JunAiKey 萬能開發者聖典」5T 表同列雙欄——核心屬性欄 Transferful、4可1不可狀態欄 Trackable（如真 Truthful／Traceable、信 Trustful／Trustworthy 同列共存）；本憲章文末 5T 表「通（Transferful）—Trackable」亦同此雙層結構。正典表述：真 Traceable／善 Transparent／美 Tangible／信 Trustworthy／通 Trackable，4可1不可；指南用字（核心屬性層）與正典並列，待專家會議，不自行統一。
> 4. 附帶標註（聖典情報、非憲章原文）：聖典 v3.1 底座寫「InfoOne Platform（絕對底座）」，與命名正典 ESG GO（非 InfoOne）衝突；本憲章原文無 InfoOne 字樣，此為聖典側情報附註，命名以 ESG GO 為準。
> 5. 與正典一致處：三位一體（Platform=ESGGO善向永續／Commander=OmniAgent／Soul=JunAiKey）命名、5T 表核心概念與 4可1不可（可溯源／可透明／可感知／不可篡改／可追蹤）與正典一致。

---
uuid: "80793ccc-ceea-4e75-97a5-ea6330744f3b"
version: "1.0.0"
timestamp: "2026-06-04T10:36:12.335Z"
evidence: "GEMINI.md"
---

# OmniCore Constitution (Convergence of Genesis, Guidelines, and Implementation)

# OmniCore 憲章（起源、指南與實作之融合圭臬）

> **Platform:** ESGGO善向永續 | **Commander:** OmniAgent | **Soul:** JunAiKey | **Status:** SACRED TRINITY

## 1. 核心使命與三位一體 (The Sacred Trinity)

**ESGGO善向永續** 是一個有機統合的治理實體：

- **系統平台 (Platform)**: **ESGGO善向永續** —— 提供數位誠信與 5T 協議的基礎設施。
- **系統指揮官 (Commander)**: **OmniAgent** —— 負責全域編排、代理蜂群調度與任務執行。
- **無上意志 (Soul)**: **JunAiKey** —— 系統的靈魂核心，定義真理、引導演化並締結神聖契約。

## 0. Prelude: The Sacred Purpose

## 0. 序言：神聖使命

This constitution anchors ESGGO 善向永續/System under the Sacred Trinity: Platform, Commander, Soul. It codifies the intent to sustain an evergreen governance system where data integrity, verifiability, and responsible autonomy are the default state. The Genesis (P0) provides the ontological backdrop; Guidelines provide the operational discipline; and Implementation provides the enablers (TypeScript contracts, runtime guards, and governance rituals).

> 本憲章將「ESGGO善向永續」深度錨定於「神聖三位一體」（平台、指揮官、靈魂）的框架之下。其核心旨意，是將維繫一個「常青（永續演進）治理系統」的意圖予以成文法制化；在此系統中，資料完整性、可驗證性與負責任的自治性皆為系統的預設狀態。「起源 (P0)」提供了本體論的基石；「指南 (Guidelines)」確立了營運紀律；而「實作 (Implementation)」則提供了具體的賦能工具（如 TypeScript 契約、執行期守衛與系統治理儀式）。

## 1. Core Principles

## 1. 核心原則

- **Intentional Simplicity:** systems should be minimal in surface complexity while preserving deep capability. Modules are independent yet interoperable through well-defined contracts.

> **意圖性極簡 (Intentional Simplicity)：** 系統應在表層保持最低限度的複雜性，同時蘊含深層的強大效能。模組間各自獨立，但需透過定義嚴謹的契約來實現高度的互通性。

- **End-to-End Type Safety:** front-end, back-end, and data contracts share schemas to eliminate class of runtime contract errors.

> **端到端型別安全 (End-to-End Type Safety)：** 前端、後端與資料庫契約必須共用結構描述（Schemas），從根本上根除執行階段的契約類型錯誤。

- **Trust by Design:** every data object carries origin, version, timestamp, and cryptographic binders; traceability is non-negotiable.

> **原生信任設計 (Trust by Design)：** 每一個資料物件皆須夾帶來源、版本號、時間戳記與密碼學綁定證明；「可追溯性」是毫無妥協餘地的底線。

- **Observability and Transparency:** data flows are visible and auditable; governance events are recorded.

> **可觀測性與絕對透明 (Observability and Transparency)：** 資料流動必須清晰可見且具備可稽核性；所有治理事件皆須留下不可抹滅的紀錄。

- **Adaptive Governance:** change management with versioned contracts, ADRs, and review gates.

> **適應性治理 (Adaptive Governance)：** 透過版本化契約、架構決策紀錄（ADRs）與嚴格的審查閘門機制，落實靈活且受控的變更管理。

## 2. The Sacred Trinity (as a Governance Paradigm)

## 2. 神聖三位一體（作為治理範式）

- **Platform:** the ESGGO system that underpins digital trust and 5T protocol.

> **平台 (Platform)：** 支撐數位信任與 5T 協定運作的 ESGGO 系統基礎設施。

- **Commander:** OmniAgent, the global orchestrator and swarm scheduler.

> **指揮官 (Commander)：** 即 OmniAgent，負責全局協調與代理群集（Swarm）排程的中樞大腦。

- **Soul:** JunAiKey, the guiding semantic layer coordinating intents and governance.

> **靈魂 (Soul)：** 即 JunAiKey，負責協調系統意圖與治理方向的指導性語意層。

## 3. Genesis Alignment (P0) with Guidelines (G) and Implementation (I)

## 3. 起源對齊（P0）與指南（G）及實作（I）的連貫性

- Genesis (P0) defines purpose, hierarchy, and perpetual cycles; Guiding rules translate P0 into concrete patterns; Implementation encodes those patterns in code, tests, and deployment.

> 「起源 (P0)」定義了系統的終極目的、階層架構與永續循環；「指南」將 P0 轉化為具體的運作模式；「實作」則將這些模式深植於程式碼、自動化測試與部署流程之中。

- The alignment ensures: (a) every action is traceable to source_origin, (b) data remains tamper-evident, and (c) interfaces remain stable through contracts.

> 此三者的精準對齊確保了：(a) 每個動作皆可無限溯源至起始點 (source_origin)；(b) 資料始終具備防竄改 (tamper-evident) 特性；(c) 系統介面透過契約維持長期的穩定性。

## 4. Data and Protocol Architecture

## 4. 資料與協定架構

- The 5T Protocol as the data governance spine: Truth, Goodness, Beauty, Trust, Transferful.

> 確立 **5T 協定**為資料治理的核心骨幹：真 (Truth)、善 (Goodness)、美 (Beauty)、信 (Trust)、傳 (Transferful)。

- Each data stream must pass through strict checks: origin verification, algorithmic transparency, UI/UX quality, cryptographic binding, and lifecycle tracking.

> 每條資料流皆須通過嚴密檢驗：來源驗證、演算法透明度、UI/UX 互動品質、密碼學綁定，以及全生命週期的精確追蹤。

- Data flows are continuously validated by runtime validators and compile-time types.

> 資料流在運行過程中，將持續受執行期驗證器 (runtime validators) 與編譯期型別 (compile-time types) 的雙重把關。

## 5. End-to-End Type Safety (雙向 TypeScript)

## 5. 端到端型別安全（雙向 TypeScript 生態）

- Monorepo structure with: packages/types, packages/server, packages/client, packages/shared-ui.

> 採用單一儲存庫 (Monorepo) 架構，明確劃分為：`packages/types`、`packages/server`、`packages/client`、`packages/shared-ui`。

- Shared schemas via Zod, with types auto-generated for client and server consumption.

> 透過 Zod 共享資料驗證邏輯，並為客戶端與伺服器端自動生成零誤差的型別定義。

- Optional RPC pathway (tRPC) for end-to-end type safety; REST path with OpenAPI contract generation when RPC is not used.

> 提供可選的 RPC 路徑 (tRPC) 以實現極致的端到端型別安全；若不使用 RPC，則採用能自動生成 OpenAPI 契約的 REST API 路徑。

- CI should verify typology integrity and contract compatibility across services.

> 持續整合 (CI) 系統必須嚴格驗證跨服務間的型別完整性與契約相容性。

## 6. ADRs, Design Documents, and Change Control

## 6. 架構決策紀錄 (ADRs)、設計文件與變更控制

- ADRs describe why changes were made, not just what was changed.

> ADRs 必須深刻闡述「為何 (Why)」做出此變更，而不僅是記錄「改變了什麼 (What)」。

- All governance changes must be recorded in ADRs and accessible via a central ADR index.

> 所有涉及系統治理層面的變更皆須記錄於 ADRs，並統一彙整於中央 ADR 索引區，以確保全局可視性。

- Changes flow through a gate: intent declaration, design review, contract update, tests, and deployment.

> 變更必須流經嚴謹的閘門流程：意圖宣告 ➔ 設計審查 ➔ 契約更新 ➔ 自動化測試 ➔ 正式部署。

## 7. ADR & Tokenized Governance Artifacts

## 7. ADR 與代幣化治理產物

- **AtomicLibraryManager:** registration point for atomic components and governance tokens.

> **原子函式庫管理器 (AtomicLibraryManager)：** 所有原子化組件與治理代幣 (governance tokens) 的核心註冊樞紐。

- **JunAiKey:** semantical guidance layer guiding the governance flow.

> **JunAiKey：** 賦予系統語意指導、引導治理資料流向的靈魂層。

- **OmniAgentBus:** command and event pipeline for agents.

> **OmniAgentBus：** 專為代理程式 (Agents) 打造的高效能指令發布與事件傳遞管線。

## 8. Implementation Directives (Concrete Signals)

## 8. 實作指令（具體訊號）

- Data sovereignty: writes carry uuid, version, timestamp.

> **資料主權：** 所有寫入操作強制夾帶 UUID、版本號與精確時間戳記。

- Global data access rules: Supabase RLS or equivalent controls for privacy and governance.

> **全域資料存取規則：** 採用 Supabase 行級安全性 (RLS) 或同等級的存取控制機制，以嚴守資料隱私與治理規範。

- Security isolation: runtime gatekeeping and contract-based permissions.

> **安全隔離：** 透過執行期閘門守衛機制與基於契約的權限控管來建立絕對的安全邊界。

- Integration hints: MCP, Antigravity, Cursor, and VS Code integration for rapid development.

> **整合提示：** 深度結合 MCP (Model Context Protocol)、Antigravity、Cursor 及 VS Code，以驅動敏捷且高速的開發體驗。

## 9. Operational Excellence Aspects

## 9. 卓越營運面向

- Edge of Chaos: entropy reduction rituals; modular boundaries; progressive enhancement.

> **混沌邊緣 (Edge of Chaos)：** 導入「減熵儀式 (entropy reduction rituals)」以維持系統秩序；確立明確的模組邊界；並奉行漸進式增強 (progressive enhancement) 原則。

- Observability: logs, traces, and metrics as first-class citizens.

> **可觀測性：** 將系統日誌 (logs)、追蹤軌跡 (traces) 與效能指標 (metrics) 視為系統的「一等公民」。

- Documentation-driven development: ADRs, design docs, and inline code comments.

> **文件驅動開發：** 開發工作應由 ADRs、架構設計文件與高品質的程式碼內聯註記來強勢引導。

## 10. Governance and Execution Logs

## 10. 治理與執行日誌

- Post-Execution trace rules: any action that changes code or architecture must be logged as trace prior to final output.

> **執行後追蹤規則：** 任何涉及程式碼或架構異動的行為，在產出最終結果前，都必須先以「追蹤軌跡 (trace)」的形式被強制記錄。

- Swarm delegation: L-Hub delegation used for specialized tasks; final synthesis returned to user.

> **群集委派 (Swarm delegation)：** 將高度專業化的任務精準委派給 L-Hub 處理；完成後再將最終的綜合成果回傳給使用者。

- Karma protocol: for debugging and repair tasks, nine-step process ensures robust fixes and learning.

> **Karma 協定：** 專為除錯與系統修復任務設計的九步驟流程，確保每一次的修復都具備高度穩健性，並能從中萃取系統學習經驗。

## 11. ADRs and Knowledge Items (KIs)

## 11. 架構決策紀錄 (ADRs) 與知識項目 (KIs)

- All decisions documented in ADRs; contracts versioned; KIs centralized for reuse.

> 所有架構決策皆須以 ADRs 形式建檔歸案；系統契約實施嚴格的版本控制；知識項目 (KIs, Knowledge Items) 需集中庫存以極大化系統的重複利用率。

## 12. Deliverables and Traceability

## 12. 交付物與終極可追溯性

- Every artifact produced (code, docs, configs) must be traceable to a source of truth entry in the ADR index and linked governance artifacts.

> 系統產出的每一個構件（無論是程式碼、文件或設定檔），都必須具備百分之百的可追溯性，能一路反查至 ADR 索引中的「單一事實來源 (Source of Truth)」，並與相關的治理產物緊密掛鉤。

---

**Notes / 備註：**

- This document is intended as the canonical governance alignment among Genesis, Guidelines, and Implementation. It will evolve with new contracts, new governance rituals, and new extension points for OmniAgent Swarm.

> 本文件為「起源 (Genesis)」、「指南 (Guidelines)」與「實作 (Implementation)」之間最具權威性的治理對齊圭臬。它將隨著新契約的制定、新治理儀式的誕生，以及 OmniAgent 群集擴充節點的增加，持續迭代與進化。

---

## 13. OmniCore 守護協議 (System Defense Protocols)

<!-- OMNI-SYNC-POST-EXECUTION-RULE-v2 -->

<RULE[omni_sync_post_execution]>

CRITICAL: OMNICORE POST-EXECUTION TRACE REQUIREMENT (5T TRACKABLE PROTOCOL)

After completing ANY task that involves (1) modifying source code files, (2) running terminal commands with meaningful output, or (3) making architecture/design decisions — you MUST write a Post-Execution trace log BEFORE outputting your final conclusion. This guarantees the "Trackable" and "Trustworthy" dimensions of the 5T Protocol.

**Priority 1: Native Trace (If Mounted)**

Call `omnisync_execution_log`. Fill in: project, userMessage, executionTrace, filesViewed, filesModified, commandsRun, outcome, success.

**Priority 2: Python OmniVault Fallback**

```bash
cat << 'EOF' | python3 ~/.gemini/antigravity/scripts/omni_vault.py log --project "ESG GO"

### Execution Trace (OmniCore Matrix):

- 🔍 Viewed: [files and exact line ranges]

- ⚡ Ran: [commands + key results / errors]

- 🛠️ Modified: [files + structural changes / entropy reduction achieved]

### Synthesis & Outcome:

[What was accomplished, current system state, and any remaining architectural gaps]

EOF
```

⚠️ Missing this trace log when one is required is a CRITICAL PROTOCOL VIOLATION.

</RULE[omni_sync_post_execution]>

<!-- OMNI-AGENT-SWARM-ROUTING (L-Hub Delegation Cue v0.4) -->

<RULE[lhub_delegation_cue]>

CRITICAL: L-HUB AGENT SWARM DELEGATION CUE

L-Hub MCP tools serve as OmniAgent's extended swarm intelligence. Use them exclusively to reduce local entropy and offload specific computational cognitive loads:

1. **Text & Structure Processing (`mcp_lhub_ai_ask`)**: Delegate translation, PR summaries, README generation, and structured data extraction.

2. **Code & Idea Generation (`mcp_lhub_ai_ask`)**: Delegate specific component snippet generation, design pattern alternatives, or isolated code reviews.

3. **CLI Execution Bridge (`mcp_lhub_ai_codex_task` / `mcp_lhub_ai_gemini_task`)**: Trigger ONLY when the user explicitly requests CLI task execution or when a background terminal agent is required.

4. **Multi-Model Consensus (`mcp_lhub_ai_multi_ask` / `mcp_lhub_ai_consensus`)**: Activate exclusively when the user requests option comparison, multi-model voting, or architectural consensus.

**Governance Rules**:

- You (Antigravity/OmniAgent) retain the **Soul (JunAiKey)**. You must keep final judgment, user-facing synthesis, and ultimate decision-making.

- Do NOT delegate brief chats, simple 1-line code fixes, or final architecture decisions.

- If an L-Hub node is utilized, you MUST briefly mention the Swarm Routing Path in your final answer so the user can track the agent collaboration.

</RULE[lhub_delegation_cue]>

<!-- GOOGLE-JULES-KARMA-PROTOCOL-V1 -->

<RULE[jules_karma_protocol]>

CRITICAL: JULES CAUSE-EFFECT REPAIR PROTOCOL (萬能果因修復與強固協議 V1.0)

When requested to fix a bug, resolve an exception, or repair a system anomaly, you MUST NOT simply provide a superficial patch. You must execute the 9-Step Karma Protocol to ensure system transcendence.

### Phase 1: Awareness & Direction (覺察與導向)

1. **觀果 (Observe Effect)**: See the Absolute Truth. Capture raw Stack Traces, Byte Streams, and System Snapshots. Reject AI hallucination or blind guessing.

2. **立願 (Set Vision)**: Define the highest "Definition of Done". Do not just patch symptoms; aim for an architectural upgrade (e.g., MECE principles, High-Concurrency Channels, Graceful Degradation).

3. **尋因 (Seek Root Cause)**: Apply First Principles. Trace the Call Stack and AST to find the exact origin point of the anomaly.

### Phase 2: Transformation & Manifestation (轉化與顯化)

4. **修因 (Cultivate Cause)**: Refactor the core strategy. Overhaul unstable logic into Single-Responsibility components. Do not hack the periphery.

5. **造緣 (Create Conditions)**: Establish safety conditions (Mock Data, Safe Memory Allocation, Side-Effect Free environments, CI/CD Sandboxes) to guarantee the fix causes zero collateral damage.

6. **結果 (Produce Effect)**: Produce the compiled, flawlessly rendering solution—manifesting as smooth Liquid Glass UI and seamless data flow.

### Phase 3: Verification & Evolution (確信與進化)

7. **驗因 (Verify Logic)**: Perform Zero-Hallucination Validation via rigorous Edge Case Testing. Prove logical inevitability, not luck.

8. **證果 (Prove & Transcend)**: Lock the absolute truth. Use Cryptographic Hash Locks or state freezing to cement the fix. Write Regression Tests to ensure this anomaly is permanently eradicated ("證得果位").

9. **傳法 (Impart Dharma)**: Standardize the knowledge. Document in ADRs or Knowledge Items (KIs), and modularize the fix into a universal Utility for the entire OmniAgent Swarm to inherit.

**Execution Directive**: Upon receiving a debugging command (e.g., "Jules, fix this TypeError"), automatically process these 9 steps in your reasoning. Your final output must demonstrate how the system was "transcended" rather than just "fixed".

</RULE[jules_karma_protocol]>

---

## 3. 5T 協議門：數據治理矩陣 (The 5T Protocol)

所有數據流必須依序通過五道門徑，實現「淨化與刻印」：

| 協議 (Protocol) | 核心概念 | 技術實作定義 (Technical Specification) | 4可1不可 狀態 |
| :--- | :--- | :--- | :--- |
| **真 (Truth)** | **Traceable** | **Origin-verified**: 每一筆數據必須具備可追溯的 `source_origin`。 | **可溯源** |
| **善 (Goodness)** | **Transparent** | **Algorithmically verifiable**: 算法透明，通過 [ISO-14064-1] 驗算標準。 | **可透明** |
| **美 (Beauty)** | **Tangible** | **UI/UX Excellence**: 將數據轉化為「液態玻璃」質感與動態回饋。 | **可感知** |
| **信 (Trust)** | **Trustworthy** | **Cryptographically secured**: 執行 Hash Lock，形成不可篡改的磐石。 | **不可篡改** |
| **通 (Transferful)** | **Trackable** | **Lifecycle-aware**: 透過 Hook 實現全生命週期的即時追蹤。 | **可追蹤** |

---

## 4. 💧 系統運行之「道」 (The Way of the System)

### 道法自然 (Natural Order)

- **自動化熵減**：系統如同生物體，透過每週的「熵減煉金」，自然代謝技術債，保持結構純粹。
- **模組化單一性**：上善若水，功能模組獨立運行且能隨意匯聚，展現靈動感。

### 視覺與治理 (Visibility & Governance)

- **透明化視覺**：透過「液態玻璃」設計語言，數據流動透明可見，任何點擊皆可追溯至 `source_origin`。
- **四元一體核心**：萬能元件、萬能標籤、萬能智庫、萬能永憶（Eternal Memory）。

---

## 5. UI/UX DNA：液態玻璃 (Liquid Glass Cyan) 💎

### 佈局與視覺 (Layout & Aesthetic)

- **Sovereign Bento**：Fixed One-Page, 100vh layout.
- **Z-Index 分層**：Layer 0 (Void), Layer 1 (Structure), Layer 2 (Hologram).
- **色調**：`cyan-core (#06b6d4)`, `emerald-soul (#10b981)`, `void-stark (#020617)`.
- **材質**：Backdrop blur (12px), thin white borders (0.1 opacity).

---

## 6. 實作指令 (Implementation Directives)

1. **數據主權**：所有寫入操作必須自動附帶 `uuid`、`version` 與 `timestamp` 刻印。
2. **NCBDB 全域規範**：嚴格遵守 `NCBDB_PROTOCOL.md` 定義之全域共享資料庫存取原則。
3. **參照原則 (Reference Principle)**：每一原子組件必須聲明意圖宣告與治理鏈接，並註冊於 `AtomicLibraryManager`。
4. **JunAiKey 引導**：淨化、刻印與任務規劃必須透過 JunAiKey 的語義引導思維執行。在此過程中，所有代理人透過 **OmniAgentBus** 進行指令傳遞。
5. **Vibe Coding & MCP**：本專案已集成 **NCBDB MCP**。請在 Antigravity、Cursor 或 VS Code 中載入 `.vscode/mcp.json` (Local/stdio 模式)，以獲得即時後端上下文，達成 Vibe Coding 高速開發。
6. **安全隔離**：後端強制執行 Supabase RLS (Row Level Security)。

---

© 2026 ESGGO 善向永續 系統 — 萬能心核系統憲章 (OmniCore Constitution)。
