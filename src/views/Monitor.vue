<template>
  <div>
    <div class="page-head">
      <div class="page-title">动态监控</div>
      <div class="head-right search-bar">
        <el-input v-model="kw" placeholder="搜索企业/事件" clearable style="width:180px" />
        <el-select v-model="lvlF" placeholder="全部级别" clearable style="width:110px">
          <el-option v-for="l in ['警告', '关注', '提示', '待分级']" :key="l" :label="l" :value="l" />
        </el-select>
        <el-button type="primary" :icon="Search">搜索</el-button>
      </div>
    </div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">监控企业</div><div class="kpi-val">1,842</div><div class="kpi-delta mut">客商 1,204 · 供应商 486 · 竞对 152</div></div>
      <div class="kpi-card"><div class="kpi-label">预警规则</div><div class="kpi-val">{{ rules.length + 190 }}条</div><div class="kpi-delta mut">五大事件类 · 阈值可配置</div></div>
      <div class="kpi-card"><div class="kpi-label">本周事件</div><div class="kpi-val">17</div><div class="kpi-delta warn">警告 3 · 关注 6 · 提示 8</div></div>
      <div class="kpi-card"><div class="kpi-label">处置闭环率</div><div class="kpi-val">92.4%</div><div class="kpi-delta up">平均处置 1.8 个工作日</div></div>
    </div>
    <el-card>
      <el-tabs v-model="tab">
        <!-- 风险事件流 -->
        <el-tab-pane label="⚡ 风险事件流" name="events">
          <el-table :data="filteredEvents" size="small" height="430" @row-click="r => openEvent(r)">
            <el-table-column label="级别" width="90"><template #default="{ row }"><el-tag :type="lvlType(row.lvl)" size="small">{{ row.lvl || '待分级' }}</el-tag></template></el-table-column>
            <el-table-column prop="cat" label="类别" width="90" />
            <el-table-column prop="t" label="事件" min-width="230" show-overflow-tooltip />
            <el-table-column prop="co" label="企业" min-width="170" show-overflow-tooltip />
            <el-table-column prop="time" label="时间" width="100" />
            <el-table-column label="操作" width="100" fixed="right"><template #default="{ row }"><el-link type="primary" @click.stop="openEvent(row)">执行详情</el-link></template></el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 预警触发（独立模块 · 大数据量滑动查看） -->
        <el-tab-pane label="📨 预警触发" name="hits">
          <el-table :data="HITS" size="small" height="430">
            <el-table-column prop="rule" label="命中规则" min-width="220" show-overflow-tooltip><template #default="{ row }"><span class="mono">{{ row.rule }}</span></template></el-table-column>
            <el-table-column prop="co" label="企业" min-width="150" />
            <el-table-column prop="val" label="命中值" width="130" />
            <el-table-column prop="th" label="阈值比对" width="140"><template #default="{ row }"><span class="mut">{{ row.th }}</span></template></el-table-column>
            <el-table-column label="档位" width="80"><template #default="{ row }"><el-tag :type="lvlType(row.lvl)" size="small">{{ row.lvl || '待分级' }}</el-tag></template></el-table-column>
            <el-table-column prop="act" label="触发动作" min-width="200" show-overflow-tooltip />
          </el-table>
        </el-tab-pane>

        <!-- 信息推送（独立模块） -->
        <el-tab-pane label="📬 信息推送" name="push">
          <div style="display:flex;justify-content:flex-end;margin-bottom:8px"><el-button size="small" @click="$message.success('推送渠道配置：风控云平台 + OA/邮箱 + 短信 · 按等级矩阵推送')">⚙️ 推送渠道配置</el-button></div>
          <el-table :data="pushes" size="small" height="430">
            <el-table-column prop="time" label="推送时间" width="120" />
            <el-table-column prop="ev" label="事件" min-width="230" show-overflow-tooltip />
            <el-table-column prop="ch" label="渠道" width="130" />
            <el-table-column prop="to" label="接收人" width="140" />
            <el-table-column label="状态" width="90"><template #default="{ row }"><el-tag :type="row.st === '已读' ? 'success' : 'danger'" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="90" fixed="right"><template #default="{ row, $index }"><el-link type="primary" @click="resend($index)">重发</el-link></template></el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 处置跟踪 -->
        <el-tab-pane label="🗂️ 处置跟踪" name="disp">
          <el-table :data="tickets" size="small" height="430">
            <el-table-column prop="no" label="工单号" width="120" />
            <el-table-column prop="ev" label="事件" min-width="200" show-overflow-tooltip />
            <el-table-column prop="co" label="企业" min-width="160" show-overflow-tooltip />
            <el-table-column label="接手人" width="130"><template #default="{ row }"><span v-if="row.owner === '—'" class="mut">待接手</span><template v-else>{{ row.owner }}</template></template></el-table-column>
            <el-table-column label="状态" width="90"><template #default="{ row }"><el-tag :type="row.st === '待接手' ? 'info' : row.st === '处理中' ? 'warning' : 'success'" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column label="最终结果" min-width="190" show-overflow-tooltip><template #default="{ row }"><span v-if="row.res !== '—'">{{ row.res }}</span><span v-else class="mut">—</span></template></el-table-column>
            <el-table-column label="操作" width="170" fixed="right">
              <template #default="{ row }">
                <div class="gap-actions">
                  <el-link v-if="row.st === '待接手'" type="warning" @click="take(row)">接手</el-link>
                  <el-link v-if="row.st === '处理中'" type="success" @click="done(row)">办结</el-link>
                  <el-link type="primary" @click="traceTicket(row)">处置轨迹</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 数据采集任务 -->
        <el-tab-pane label="📥 数据采集任务" name="jobs">
          <el-table :data="jobs" size="small" height="430">
            <el-table-column prop="no" label="任务号" width="110" />
            <el-table-column prop="name" label="任务" min-width="170" />
            <el-table-column prop="time" label="开始时间" width="150" />
            <el-table-column prop="dur" label="耗时" width="90" />
            <el-table-column label="进度" width="160"><template #default="{ row }"><el-progress :percentage="row.pct" :stroke-width="8" /></template></el-table-column>
            <el-table-column label="状态" width="150"><template #default="{ row }"><el-tag :type="row.pct === 100 ? 'success' : 'danger'" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="140" fixed="right">
              <template #default="{ row, $index }">
                <div class="gap-actions">
                  <el-link v-if="row.pct < 100" type="warning" @click="retry($index)">重试</el-link>
                  <el-link type="primary" @click="jobLog(row)">执行日志</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 规则配置（独立模块 · 可新增） -->
        <el-tab-pane label="⚙️ 规则配置" name="rules">
          <div style="display:flex;justify-content:flex-end;margin-bottom:8px"><el-button type="primary" size="small" @click="ruleFormOpen = true">＋ 新增规则</el-button></div>
          <el-table :data="rules" size="small" height="430">
            <el-table-column prop="id" label="规则号" width="90" />
            <el-table-column prop="cat" label="类别" width="90" />
            <el-table-column prop="name" label="规则名称" min-width="180" show-overflow-tooltip />
            <el-table-column label="监控字段" width="150"><template #default="{ row }"><el-tag size="small" effect="plain">{{ row.field }}</el-tag></template></el-table-column>
            <el-table-column label="阈值条件" width="130"><template #default="{ row }"><span class="mono">{{ row.field }} {{ row.op }} {{ row.val }}</span></template></el-table-column>
            <el-table-column label="默认档位" width="90"><template #default="{ row }"><el-tag :type="lvlType(row.lvl)" size="small">{{ row.lvl }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="110" fixed="right">
              <template #default="{ row, $index }">
                <div class="gap-actions">
                  <el-link type="primary" @click="editRule(row)">编辑</el-link>
                  <el-link type="danger" @click="delRule($index)">删除</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 事件分级（独立模块） -->
        <el-tab-pane label="🎚️ 事件分级" name="levels">
          <el-alert type="info" :closable="false" style="margin-bottom:12px">
            按自身风险偏好将事件归入 警告 / 关注 / 提示 —— 分级即时生效于推送渠道与处置策略（警告=强推送+强制工单）
          </el-alert>
          <el-table :data="levelEvents" size="small" height="400">
            <el-table-column prop="cat" label="类别" width="90" />
            <el-table-column prop="t" label="事件" min-width="240" show-overflow-tooltip />
            <el-table-column prop="co" label="企业" min-width="170" show-overflow-tooltip />
            <el-table-column label="分级" width="110">
              <template #default="{ row }">
                <el-select v-model="row.lvl" size="small" placeholder="待分级" clearable style="width:100%">
                  <el-option v-for="l in ['警告', '关注', '提示']" :key="l" :label="l" :value="l" />
                </el-select>
              </template>
            </el-table-column>
          </el-table>
          <div style="text-align:right;margin-top:10px"><el-button type="warning" size="small" @click="saveLevels">💾 保存分级策略</el-button></div>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 事件执行链路 -->
    <el-dialog v-model="eventOpen" :title="'事件执行链路 · ' + (curEvent?.cat || '')" width="760px" top="6vh">
      <template v-if="curEvent">
        <div style="display:flex;gap:10px;align-items:center;margin-bottom:14px">
          <el-tag :type="lvlType(curEvent.lvl)">{{ curEvent.lvl || '待分级' }}</el-tag>
          <b style="color:#0f3468;font-size:13.5px">{{ curEvent.t }}</b>
          <span class="mut" style="font-size:12px">{{ curEvent.co }} · {{ curEvent.time }}</span>
        </div>
        <div class="chain">
          <div v-for="c in curEvent.chain" :key="c[0]" class="chain-item">
            <div class="chain-date">{{ c[0] }} · {{ c[1] }}</div>
            <div class="chain-ds">{{ c[2] }}</div>
          </div>
        </div>
        <el-link v-if="curEvent.ticket" type="primary" @click="eventOpen = false; tab = 'disp'">查看处置工单 {{ curEvent.ticket }} →</el-link>
      </template>
    </el-dialog>

    <!-- 新增/编辑规则 -->
    <el-dialog v-model="ruleFormOpen" :title="ruleForm.id ? '编辑规则 · ' + ruleForm.id : '新增监控规则'" width="520px">
      <el-form label-width="90px">
        <el-form-item label="规则名称"><el-input v-model="ruleForm.name" placeholder="如：欠税公告新增" /></el-form-item>
        <el-form-item label="事件类别"><el-select v-model="ruleForm.cat" style="width:100%"><el-option v-for="c in ['基本信息', '持续运营', '合规经营', '司法涉诉', '履约风险', '纳税风险']" :key="c" :label="c" :value="c" /></el-select></el-form-item>
        <el-form-item label="监控字段"><el-select v-model="ruleForm.field" style="width:100%" placeholder="指定要监控的字段"><el-option v-for="f in FIELD_OPTIONS" :key="f" :label="f" :value="f" /></el-select></el-form-item>
        <el-form-item label="阈值条件">
          <div style="display:flex;gap:8px;width:100%">
            <el-select v-model="ruleForm.op" style="width:90px"><el-option v-for="o in ['≥', '≤', '=', '变动']" :key="o" :label="o" :value="o" /></el-select>
            <el-input v-model="ruleForm.val" placeholder="如：1 次 / 5 天 / 8%" />
          </div>
        </el-form-item>
        <el-form-item label="默认档位"><el-select v-model="ruleForm.lvl" style="width:100%"><el-option v-for="l in ['警告', '关注', '提示']" :key="l" :label="l" :value="l" /></el-select></el-form-item>
      </el-form>
      <template #footer><el-button type="warning" @click="saveRule">保存并生效</el-button><el-button @click="ruleFormOpen = false">取消</el-button></template>
    </el-dialog>

    <!-- 工单轨迹 / 日志 -->
    <el-dialog v-model="ticketOpen" :title="'处置轨迹 · ' + (curTicket?.no || '')" width="560px">
      <el-timeline v-if="curTicket">
        <el-timeline-item v-for="l in curTicket.log" :key="l[0]" :timestamp="l[0]">{{ l[1] }}</el-timeline-item>
      </el-timeline>
      <el-alert v-if="curTicket?.res !== '—'" type="success" :closable="false"><b>最终结果：</b>{{ curTicket.res }}</el-alert>
    </el-dialog>
    <el-dialog v-model="jobLogOpen" :title="'执行日志 · ' + (curJob?.no || '')" width="560px">
      <div class="code-block">{{ curJob?.log.join('\n') }}</div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { EVENTS, HITS, PUSHES, TICKETS, JOBS, RULES_INIT, FIELD_OPTIONS } from '../data/mock'
import { useRoleStore } from '../stores/role'

const role = useRoleStore()
const tab = ref('events')
const kw = ref(''); const lvlF = ref('')
const filteredEvents = computed(() => EVENTS.filter(e =>
  (!kw.value || (e.t + e.co).toLowerCase().includes(kw.value.toLowerCase())) &&
  (!lvlF.value || (lvlF.value === '待分级' ? !e.lvl : e.lvl === lvlF.value))
))
function lvlType(l) { return l === '警告' ? 'danger' : l === '关注' ? 'warning' : l === '提示' ? 'primary' : 'info' }

const eventOpen = ref(false); const curEvent = ref(null)
function openEvent(e) { curEvent.value = e; eventOpen.value = true }

const pushes = ref([...PUSHES])
function resend(i) { pushes.value[i].st = '已读'; ElMessage.success('已重新推送：' + pushes.value[i].ev) }

const tickets = ref(TICKETS.map(t => ({ ...t })))
function take(t) { t.owner = `${role.info.un}（当前视角）`; t.st = '处理中'; t.log.push(['刚刚', `${role.info.un} 接手工单`]); ElMessage.success(`工单 ${t.no} 已由您接手 · 轨迹已留痕`) }
function done(t) { t.st = '已办结'; t.res = t.res === '—' ? '已复核处置 · 结果回写事件流并反哺名单/模型' : t.res; t.log.push(['刚刚', '办结：' + t.res]); ElMessage.success(`工单 ${t.no} 已办结 · 结果已反哺名单与模型`) }
const ticketOpen = ref(false); const curTicket = ref(null)
function traceTicket(t) { curTicket.value = t; ticketOpen.value = true }

const jobs = ref(JOBS.map(j => ({ ...j, log: [...j.log] })))
function retry(i) { const j = jobs.value[i]; j.pct = 100; j.st = '成功'; j.dur = '18 分钟'; j.log.push('[重试成功] 备用源连接成功 · 增量 41,204 条 · 入库完成'); ElMessage.success(j.no + ' 重试成功 · S5 数据已补齐') }
const jobLogOpen = ref(false); const curJob = ref(null)
function jobLog(j) { curJob.value = j; jobLogOpen.value = true }

const rules = ref(RULES_INIT.map(r => ({ ...r })))
const ruleFormOpen = ref(false)
const ruleForm = reactive({ id: '', name: '', cat: '基本信息', field: '', op: '≥', val: '', lvl: '提示' })
function editRule(r) { Object.assign(ruleForm, r); ruleFormOpen.value = true }
function delRule(i) { rules.value.splice(i, 1); ElMessage.success('规则已删除 · 变更留痕') }
function saveRule() {
  if (!ruleForm.name || !ruleForm.field) { ElMessage.warning('请填写规则名称并指定监控字段'); return }
  if (ruleForm.id) {
    const r = rules.value.find(x => x.id === ruleForm.id)
    Object.assign(r, { ...ruleForm })
    ElMessage.success(`规则 ${r.id} 已保存生效 · 变更留痕`)
  } else {
    const id = 'R-' + String(90 + rules.value.length).padStart(3, '0')
    rules.value.push({ ...ruleForm, id })
    ElMessage.success(`新规则 ${id} 已创建生效：监控「${ruleForm.field}」 ${ruleForm.op} ${ruleForm.val} → ${ruleForm.lvl}`)
  }
  ruleFormOpen.value = false
}

const levelEvents = ref(EVENTS.map(e => ({ cat: e.cat, t: e.t, co: e.co, lvl: e.lvl })))
function saveLevels() {
  const c = { 警告: 0, 关注: 0, 提示: 0 }
  levelEvents.value.forEach(e => { if (e.lvl) c[e.lvl]++ })
  ElMessage.success(`分级策略已保存：警告 ${c['警告']} · 关注 ${c['关注']} · 提示 ${c['提示']} —— 已生效于推送渠道与处置工单策略`)
}
</script>
