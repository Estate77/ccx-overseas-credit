<template>
  <div>
    <div class="page-head">
      <div class="page-title">AI助手</div>
    </div>
    <el-card>
      <el-tabs v-model="tab">
        <!-- AI 问数 -->
        <el-tab-pane label="💬 AI问数" name="chat">
          <div ref="chatBox" class="chat-area">
            <div v-for="m in messages" :key="m.id" class="msg-row" :class="{ user: m.role === 'user' }">
              <span class="msg-ava">{{ m.role === 'user' ? '👤' : '🤖' }}</span>
              <div class="bubble" :class="m.role === 'user' ? 'user' : 'ai'"><div v-html="m.html"></div></div>
            </div>
          </div>
          <div class="chips-title" style="font-size:12px;font-weight:700;color:#0f3468;margin:10px 0 6px;letter-spacing:1px">快捷模板 · 提问推荐</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <el-button v-for="q in AI_QUESTIONS" :key="q" size="small" round plain @click="ask(q)">{{ q }}</el-button>
          </div>
          <div style="display:flex;gap:10px;align-items:center">
            <Sender v-model:value="input" placeholder="一句话提问，Enter 发送" @submit="send" style="flex:1" />
            <el-button :icon="Microphone" @click="voice">语音</el-button>
            <el-button @click="clear">清空</el-button>
          </div>
        </el-tab-pane>

        <!-- Agent 广场 -->
        <el-tab-pane label="🤖 Agent 广场" name="agents">
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px">
            <el-card v-for="(a, i) in AGENTS" :key="a.n" shadow="hover" style="cursor:pointer" @click="openAgent(i)">
              <div style="display:flex;align-items:center;gap:9px"><span style="font-size:24px">{{ a.i }}</span><b style="color:#0f3468;font-size:13.5px">{{ a.n }}</b></div>
              <div class="mut" style="font-size:12px;line-height:1.7;margin:8px 0">{{ a.d }}</div>
              <div style="display:flex;align-items:center"><el-tag size="small" type="warning" effect="plain">{{ a.s }}</el-tag><el-link type="primary" :underline="false" style="margin-left:auto">开始对话 →</el-link></div>
            </el-card>
          </div>
        </el-tab-pane>

        <!-- MCP 数据服务 -->
        <el-tab-pane label="🔌 MCP 数据服务" name="mcp">
          <div style="display:flex;justify-content:flex-end;align-items:center;gap:8px;margin-bottom:10px">
            <el-select v-model="mcpType" placeholder="类型" clearable style="width:120px"><el-option v-for="t in mcpTypes" :key="t" :label="t" :value="t" /></el-select>
            <el-select v-model="mcpAud" placeholder="服务对象" clearable style="width:120px"><el-option v-for="a in mcpAuds" :key="a" :label="a" :value="a" /></el-select>
            <el-input v-model="mcpKw" placeholder="搜索服务" clearable style="width:180px" />
            <el-button type="primary" :icon="Search">搜索</el-button>
          </div>
          <el-table :data="mcpFiltered" size="small" height="430" @row-click="r => openMcp(r)" style="cursor:pointer">
            <el-table-column prop="id" label="服务标识" width="200"><template #default="{ row }"><span class="mono">{{ row.id }}</span></template></el-table-column>
            <el-table-column prop="name" label="服务名称" min-width="160" />
            <el-table-column label="类型" width="110"><template #default="{ row }"><el-tag size="small">{{ row.type }}</el-tag></template></el-table-column>
            <el-table-column label="服务对象" width="150"><template #default="{ row }">{{ row.aud.join(' / ') }}</template></el-table-column>
            <el-table-column prop="tools.length" label="工具数" width="80" />
            <el-table-column label="状态" width="90"><template #default="{ row }"><el-tag :type="row.st === '已发布' ? 'success' : 'warning'" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column prop="sla" label="SLA" min-width="140" />
            <el-table-column label="操作" width="100" fixed="right"><template #default="{ row }"><el-link type="primary" @click.stop="openMcp(row)">接口说明</el-link></template></el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- Agent 对话 -->
    <el-dialog v-model="agentOpen" :title="'Agent 对话 · ' + (AGENTS[curAgent]?.n || '')" width="640px" top="6vh">
      <div ref="agentBox" class="chat-area compact">
        <div v-for="(m, i) in agentMsgs" :key="i" class="msg-row" :class="{ user: m.role === 'user' }">
          <span class="msg-ava">{{ m.role === 'user' ? '👤' : '🤖' }}</span>
          <div class="bubble" :class="m.role === 'user' ? 'user' : 'ai'"><div v-html="m.html"></div></div>
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">
        <el-button v-for="(f, k) in AGENTS[curAgent]?.faq || []" :key="k" size="small" round plain @click="agentAsk(k)">💬 {{ f[0] }}</el-button>
      </div>
      <Sender v-model:value="agentInput" placeholder="向该 Agent 提问…" @submit="agentSend" />
    </el-dialog>

    <!-- MCP 接口说明（含在线测试） -->
    <el-dialog v-model="mcpOpen" :title="'MCP 接口说明 · ' + (curMcp?.name || '')" width="820px" top="5vh">
      <template v-if="curMcp">
        <el-descriptions :column="2" border size="small">
          <el-descriptions-item label="服务标识"><span class="mono">{{ curMcp.id }}</span></el-descriptions-item>
          <el-descriptions-item label="版本"><span class="mono">{{ curMcp.ver }}</span></el-descriptions-item>
          <el-descriptions-item label="类型">{{ curMcp.type }}</el-descriptions-item>
          <el-descriptions-item label="状态"><el-tag :type="curMcp.st === '已发布' ? 'success' : 'warning'" size="small">{{ curMcp.st }}</el-tag></el-descriptions-item>
          <el-descriptions-item label="服务对象">{{ curMcp.aud.join(' / ') }}</el-descriptions-item>
          <el-descriptions-item label="SLA"><span class="mono">{{ curMcp.sla }}</span></el-descriptions-item>
        </el-descriptions>
        <div class="sec-title" style="font-size:13px;font-weight:600;color:#0f3468;margin:14px 0 8px">tools / resources</div>
        <el-table :data="curMcp.tools.map(t => ({ t: t[0], d: t[1] }))" size="small">
          <el-table-column prop="t" label="工具" width="190" /><el-table-column prop="d" label="说明" />
        </el-table>
        <div style="font-size:13px;font-weight:600;color:#0f3468;margin:14px 0 8px">入参说明</div>
        <el-table :data="curMcp.args.map(a => ({ a: a[0], ty: a[1], req: a[2], d: a[3] }))" size="small">
          <el-table-column prop="a" label="参数" width="140" /><el-table-column prop="ty" label="类型" width="90" />
          <el-table-column label="必填" width="80"><template #default="{ row }"><el-tag :type="row.req === '必填' ? 'danger' : 'primary'" size="small">{{ row.req }}</el-tag></template></el-table-column>
          <el-table-column prop="d" label="说明" />
        </el-table>
        <div style="font-size:13px;font-weight:600;color:#0f3468;margin:14px 0 8px">调用请求</div>
        <div class="code-block">{{ curMcp.req }}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin:14px 0 8px">
          <span style="font-size:13px;font-weight:600;color:#0f3468">在线测试</span>
          <el-button type="warning" size="small" @click="mcpTest">▶ 发起测试调用</el-button>
        </div>
        <div v-if="testing" style="text-align:center;padding:14px;color:#7a8aa5"><el-icon class="is-loading"><Loading /></el-icon> 调用网关中…</div>
        <div v-else-if="testResult">
          <div class="mut" style="font-size:11.5px;margin-bottom:6px">HTTP 200 OK · 耗时 {{ testMs }}ms · 调用留痕（req-20261221-{{ testReq }}）· 鉴权：机构级 API Key ✓ · 限流：QPS 20 内</div>
          <div class="code-block">{{ testResult }}</div>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'
import { Search, Microphone } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { Sender } from 'ant-design-x-vue'
import { MCPS, AGENTS, AI_QUESTIONS, aiMatch } from '../data/mock'

const tab = ref('chat')
/* AI 问数 */
let mid = 0
const messages = ref([{ id: ++mid, role: 'ai', html: '您好，我是智象海外云 AI 问数助手。请点击下方快捷模板，或直接提问。' }])
const input = ref('')
const chatBox = ref(null)
function scrollDown() { nextTick(() => { if (chatBox.value) chatBox.value.scrollTop = chatBox.value.scrollHeight }) }
function push(m) { messages.value.push(m); scrollDown(); return messages.value[messages.value.length - 1] }
function ask(q) { askText(q) }
function send() { const q = input.value.trim(); if (!q) { ElMessage.warning('请输入问题'); return }; input.value = ''; askText(q) }
function askText(q) {
  push({ id: ++mid, role: 'user', html: q.replace(/</g, '&lt;') })
  const m = aiMatch(q)
  const typing = push({ id: ++mid, role: 'ai', html: '<span style="color:#c9a063">▍</span>' })
  let i = 0
  const timer = setInterval(() => {
    i += 9
    typing.html = m.a.slice(0, i) + '<span style="color:#c9a063">▍</span>'
    scrollDown()
    if (i >= m.a.length) {
      clearInterval(timer)
      typing.html = m.a + (m.ref ? `<div style="background:#f6f9fc;border-left:4px solid #c9a063;border-radius:0 10px 10px 0;padding:8px 12px;font-size:12px;color:#7a8aa5;margin-top:8px">${m.ref}</div>` : '')
      scrollDown()
    }
  }, 22)
}
function voice() { input.value = '查一下 Muster 最近有没有新增的司法涉诉'; ElMessage.success('🎤 语音识别完成（演示）：已转写为文字') }
function clear() { messages.value = [{ id: ++mid, role: 'ai', html: '您好，我是智象海外云 AI 问数助手。请点击下方快捷模板，或直接提问。' }] }

/* Agent 广场 */
const agentOpen = ref(false); const curAgent = ref(0)
const agentMsgs = ref([]); const agentInput = ref('')
const agentBox = ref(null)
function openAgent(i) { curAgent.value = i; agentMsgs.value = [{ role: 'ai', html: `您好，我是「${AGENTS[i].n}」Agent。${AGENTS[i].d}。请点击下方常见问题，或直接提问。` }]; agentOpen.value = true }
function scrollAgent() { nextTick(() => { if (agentBox.value) agentBox.value.scrollTop = agentBox.value.scrollHeight }) }
function agentAsk(k) {
  const f = AGENTS[curAgent.value].faq[k]
  agentMsgs.value.push({ role: 'user', html: f[0] + '？' })
  agentMsgs.value.push({ role: 'ai', html: f[1] + '<div style="background:#f6f9fc;border-left:4px solid #c9a063;padding:8px 12px;font-size:12px;color:#7a8aa5;margin-top:8px;border-radius:0 10px 10px 0">来源：已授权征信数据 · 置信度 0.9+ · 模型 ovs-2.4</div>' })
  scrollAgent()
}
function agentSend() {
  const q = agentInput.value.trim(); if (!q) return
  agentInput.value = ''
  const a = AGENTS[curAgent.value]
  const hit = a.faq.find(f => q.includes(f[0]))
  agentMsgs.value.push({ role: 'user', html: q.replace(/</g, '&lt;') })
  agentMsgs.value.push({ role: 'ai', html: hit ? hit[1] : `这个问题属于「${a.n}」能力域的延伸场景：${a.d}。基于已授权数据可给出与「${a.faq[0][0]}」相关的结论——${a.faq[0][1]}<br><span class="mut">如需其他维度，可前往对应 Agent。</span>` })
  scrollAgent()
}

/* MCP */
const mcpKw = ref(''); const mcpType = ref(''); const mcpAud = ref('')
const mcpTypes = [...new Set(MCPS.map(m => m.type))]
const mcpAuds = ['银行', '券商', '保险', '企业', '政府', '律所']
const mcpFiltered = computed(() => MCPS.filter(m =>
  (!mcpKw.value || (m.id + m.name + m.type).toLowerCase().includes(mcpKw.value.toLowerCase())) &&
  (!mcpType.value || m.type === mcpType.value) && (!mcpAud.value || m.aud.includes(mcpAud.value))
))
const mcpOpen = ref(false); const curMcp = ref(null)
const testing = ref(false); const testResult = ref(''); const testMs = ref(0); const testReq = ref(0)
function openMcp(m) { curMcp.value = m; testResult.value = ''; mcpOpen.value = true }
function mcpTest() {
  testing.value = true; testResult.value = ''
  setTimeout(() => {
    testing.value = false
    testMs.value = 80 + Math.floor(Math.random() * 300)
    testReq.value = 1000 + Math.floor(Math.random() * 9000)
    testResult.value = curMcp.value.resp
  }, 700)
}
</script>
