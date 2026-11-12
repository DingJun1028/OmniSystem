'use strict';

// 第 3 層 推理大腦的 Groq Qwen 引擎（packages/tech 版）
// 離線優先：沒有 GROQ_API_KEY 或呼叫失敗時返回 { ok:false }，由 ReasoningEngine 回落到本地策略。
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_MODEL = 'qwen/qwen3.8-27b';

function extractJson(text) {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = fenced ? fenced[1] : text;
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start === -1 || end === -1) throw new Error('completion has no JSON object');
  return JSON.parse(raw.slice(start, end + 1));
}

// 將 LLM 輸出收斂為 §3.4 StrategyStep 形狀
function coerceStrategy(parsed) {
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.steps) || !parsed.steps.length) {
    throw new Error('unexpected strategy shape');
  }
  return {
    name: String(parsed.name || 'Groq Qwen 生成策略').slice(0, 60),
    description: String(parsed.description || '').slice(0, 300),
    steps: parsed.steps.slice(0, 6).map((s, i) => ({
      step_id: 's' + (i + 1),
      action: String((s && s.action) || '').slice(0, 120),
      target_layer: Math.min(9, Math.max(0, Number((s && s.target_layer) || 0) | 0)),
      parameters: (s && s.parameters) || {},
      estimated_time: Math.min(7200, Math.max(1, Number((s && s.estimated_time) || 5) || 5)),
      resources: Array.isArray(s && s.resources) ? s.resources.slice(0, 8) : [],
    })),
    expected_outcome: String(parsed.expected_outcome || '').slice(0, 200),
    estimated_cost: Number(parsed.estimated_cost || 0) || 0,
    priority: ['high', 'medium', 'low'].includes(parsed.priority) ? parsed.priority : 'high',
    dependencies: Array.isArray(parsed.dependencies) ? parsed.dependencies.slice(0, 10) : [],
  };
}

// 由第 0/1/2 層輸出組裝 ReasoningContext 的提示
function buildPrompt(context) {
  const goal = (context.intent && context.intent.core_goal) || String(context.intent || '');
  const memories = (context.memory || []).slice(0, 8).map((m) => JSON.stringify(m.content || m));
  const env = (context.environment || []).slice(0, 5).map((e) => JSON.stringify(e.payload || e));
  return (
    `需求：${goal}\n` +
    `環境事件 ${env.length} 條：${env.join('；') || '無'}\n` +
    `記憶樞紐召回相關記憶 ${memories.length} 條：${memories.join('；') || '無'}\n` +
    `請據此制定可執行交付策略。`
  );
}

async function generateStrategy(context, { model, timeoutMs } = {}) {
  const apiKey = process.env.GROQ_API_KEY;
  const usedModel = model || process.env.GROQ_MODEL || DEFAULT_MODEL;
  if (!apiKey) return { ok: false, reason: 'no_key', model: usedModel };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs || Number(process.env.GROQ_TIMEOUT_MS || 25000));
  try {
    const res = await fetch(GROQ_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      signal: controller.signal,
      body: JSON.stringify({
        model: usedModel,
        temperature: 0.4,
        max_completion_tokens: 2048,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content:
              '你是 SSAS 系統框架第 3 層「推理大腦」的策略引擎。針對使用者需求產出可執行交付策略。' +
              '只輸出 JSON，格式：{"name":"簡短策略名","description":"一句話描述",' +
              '"steps":[{"action":"具體行動","target_layer":0-9,"estimated_time":秒數,"resources":[]}]（3-5 步，' +
              'target_layer 對應同心圓 0=意圖心核…9=演化生長環）,"expected_outcome":"預期成果",' +
              '"estimated_cost":0,"priority":"high|medium|low","dependencies":[]}。' +
              '全文使用繁體中文，不要使用「藍紫霓虹」「漂浮數據」等浮誇詞彙。',
          },
          { role: 'user', content: buildPrompt(context) },
        ],
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`groq http ${res.status}: ${detail.slice(0, 160)}`);
    }
    const data = await res.json();
    const content = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (!content) throw new Error('empty completion');
    return { ok: true, model: usedModel, strategy: coerceStrategy(extractJson(content)), usage: data.usage || null };
  } catch (err) {
    const message = String((err && err.message) || err).slice(0, 200);
    console.error(`[tech/groq] fallback to offline strategy: ${message}`);
    return { ok: false, reason: 'error', error: message, model: usedModel };
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { generateStrategy, coerceStrategy, DEFAULT_MODEL };
