<template>
  <div>
    <div class="page-head">
      <div class="page-title">数据接入</div>
      <div class="head-right search-bar">
        <el-select v-model="cat" placeholder="类别" clearable style="width:110px"><el-option v-for="c in cats" :key="c" :label="c" :value="c" /></el-select>
        <el-input v-model="kw" placeholder="搜索数据源" clearable style="width:200px" />
        <el-button type="primary" :icon="Search">搜索</el-button>
        <el-button type="warning" @click="wizard = true; step = 0">＋ 发起接入向导</el-button>
      </div>
    </div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">已上线数据源</div><div class="kpi-val">{{ srcs.filter(s => s.st === '已上线').length }}</div><div class="kpi-delta mut">自有 2 · 第三方 3 · 海外 3</div></div>
      <div class="kpi-card"><div class="kpi-label">接入中</div><div class="kpi-val" style="color:#b45309">{{ srcs.filter(s => s.st === '接入中').length }}</div><div class="kpi-delta mut">流水线平均 6.5 天</div></div>
      <div class="kpi-card"><div class="kpi-label">源健康率</div><div class="kpi-val" style="color:#1e8e3e">96.3%</div><div class="kpi-delta warn">1 源延迟处理中（S5）</div></div>
    </div>
    <el-card header="数据源目录（测试连接 / 字段映射 / 上下线 即时生效）">
      <el-table :data="filteredSrcs" size="small" height="430">
        <el-table-column prop="id" label="源ID" width="70" />
        <el-table-column prop="name" label="数据源" min-width="180" show-overflow-tooltip />
        <el-table-column label="类别" width="90"><template #default="{ row }"><el-tag size="small" :type="row.cat === '海外' ? 'warning' : row.cat === '第三方' ? 'primary' : 'success'">{{ row.cat }}</el-tag></template></el-table-column>
        <el-table-column prop="cov" label="覆盖" width="100" />
        <el-table-column prop="fields" label="字段数" width="80" />
        <el-table-column prop="freq" label="频率" width="80" />
        <el-table-column label="质量分" width="90"><template #default="{ row }"><b v-if="typeof row.q === 'number'">{{ row.q }}</b><el-tag v-else size="small" type="warning">{{ row.q }}</el-tag></template></el-table-column>
        <el-table-column label="状态" width="100"><template #default="{ row }"><el-tag size="small" :type="row.st === '已上线' ? 'success' : row.st === '⚠ 延迟' ? 'danger' : row.st === '已下线' ? 'info' : 'warning'">{{ row.st }}</el-tag></template></el-table-column>
        <el-table-column label="操作" width="210" fixed="right">
          <template #default="{ row, $index }">
            <div class="gap-actions">
              <el-link type="primary" @click="testConn(row)">测试连接</el-link>
              <el-link type="primary" @click="mapping(row)">配置映射</el-link>
              <el-link v-if="row.st !== '接入中'" :type="row.st === '已上线' ? 'danger' : 'success'" @click="toggleSrc($index)">{{ row.st === '已上线' ? '下线' : '上线' }}</el-link>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 接入向导（评估闭环全流程弹窗） -->
    <el-dialog v-model="wizard" title="数据源接入向导（全流程闭环）" width="860px" top="5vh" :close-on-click-modal="false">
      <el-steps :active="step" align-center finish-status="success" style="margin-bottom:18px">
        <el-step title="基础信息" /><el-step title="合规与授权" /><el-step title="六维评估" /><el-step title="接入流水线" /><el-step title="完成上线" />
      </el-steps>

      <!-- Step 1 基础信息 -->
      <div v-if="step === 0">
        <el-form label-width="130px">
          <el-row :gutter="16">
            <el-col :span="12"><el-form-item label="数据源名称" required><el-input v-model="w.name" placeholder="如：拉美商业登记数据" /></el-form-item></el-col>
            <el-col :span="12"><el-form-item label="数据类别" required><el-select v-model="w.cat" style="width:100%"><el-option value="自有" /><el-option value="第三方" /><el-option value="海外" /></el-select></el-form-item></el-col>
            <el-col :span="12"><el-form-item label="提供方" required><el-input v-model="w.provider" placeholder="如：秘鲁国家登记局" /></el-form-item></el-col>
            <el-col :span="12"><el-form-item label="覆盖国家" required><el-input v-model="w.cov" placeholder="如：秘鲁、智利等 8 国" /></el-form-item></el-col>
            <el-col :span="12"><el-form-item label="字段数量" required><el-input v-model="w.fields" placeholder="如：187" /></el-form-item></el-col>
            <el-col :span="12"><el-form-item label="更新频率" required><el-select v-model="w.freq" style="width:100%"><el-option value="实时" /><el-option value="日更" /><el-option value="周更" /><el-option value="月更" /></el-select></el-form-item></el-col>
          </el-row>
        </el-form>
      </div>

      <!-- Step 2 合规与授权 -->
      <div v-if="step === 1">
        <el-form label-width="130px">
          <el-row :gutter="16">
            <el-col :span="12"><el-form-item label="授权链路文件" required><el-input v-model="w.auth" placeholder="授权书 / 合同编号" /></el-form-item></el-col>
            <el-col :span="12"><el-form-item label="数据出境路径" required><el-select v-model="w.abroad" style="width:100%"><el-option value="无需出境" /><el-option value="SCC 标准合同" /><el-option value="安全评估" /></el-select></el-form-item></el-col>
            <el-col :span="12"><el-form-item label="用途限定" required><el-select v-model="w.use" style="width:100%"><el-option value="授信审批" /><el-option value="供应商准入" /><el-option value="合规尽调 / KYB" /></el-select></el-form-item></el-col>
            <el-col :span="12"><el-form-item label="合规责任人" required><el-input v-model="w.owner" placeholder="姓名 · 部门" /></el-form-item></el-col>
          </el-row>
        </el-form>
      </div>

      <!-- Step 3 六维评估（弹窗内实时联动） -->
      <div v-if="step === 2">
        <el-row :gutter="20">
          <el-col :span="13">
            <div v-for="(d, i) in w.dims" :key="i" style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
              <span style="width:76px;font-size:12.5px;color:#64748b;flex-shrink:0">{{ DIM_NAMES[i] }}</span>
              <el-slider v-model="w.dims[i]" style="flex:1" />
              <b style="width:34px;text-align:right">{{ w.dims[i] }}</b>
              <span class="mut" style="width:36px;font-size:11px">{{ DIM_WEIGHTS[i] * 100 }}%</span>
            </div>
            <el-checkbox v-model="w.veto"><span style="color:#c63b22">合规红线：授权链路 / 数据出境路径存疑（一票否决）</span></el-checkbox>
          </el-col>
          <el-col :span="11">
            <div class="score-result" :class="verdict.cls">
              <span class="big">{{ score }}</span>
              <div><b style="font-size:15px">{{ verdict.text }}</b><div class="mut" style="font-size:12px;margin-top:4px">{{ verdict.tip }}</div></div>
            </div>
          </el-col>
        </el-row>
      </div>

      <!-- Step 4 接入流水线（同步任务 + 存储分层 · 弹窗内流程查看） -->
      <div v-if="step === 3">
        <div style="font-size:13px;font-weight:600;color:#0f3468;margin-bottom:10px">同步任务执行 <span class="mut" style="font-weight:400;font-size:12px">（采集 → 清洗 → 入库 → 校验）</span></div>
        <el-table :data="pipeline" size="small" style="margin-bottom:14px">
          <el-table-column prop="t" label="任务" width="200" />
          <el-table-column label="进度" width="220"><template #default="{ row }"><el-progress :percentage="row.pct" :stroke-width="8" :status="row.pct === 100 ? 'success' : undefined" /></template></el-table-column>
          <el-table-column label="状态" width="110"><template #default="{ row }"><el-tag size="small" :type="row.pct === 100 ? 'success' : 'warning'">{{ row.pct === 100 ? '成功' : '执行中' }}</el-tag></template></el-table-column>
          <el-table-column label="日志" min-width="280"><template #default="{ row }"><span class="mut" style="font-size:11.5px">{{ row.log }}</span></template></el-table-column>
        </el-table>
        <div style="font-size:13px;font-weight:600;color:#0f3468;margin-bottom:10px">存储分层落位</div>
        <el-table :data="layers" size="small">
          <el-table-column prop="k" label="层级" width="120" /><el-table-column prop="d" label="内容" min-width="280" /><el-table-column prop="n" label="规模" width="110" />
        </el-table>
      </div>

      <!-- Step 5 完成 -->
      <div v-if="step === 4">
        <el-result icon="success" title="接入完成 · 已上线" sub-title="数据源已进入目录并纳入 SLA 监控，后续质量规则自动生效">
          <template #extra>
            <el-button type="primary" @click="wizard = false">关闭</el-button>
          </template>
        </el-result>
      </div>

      <template #footer>
        <el-button v-if="step > 0 && step < 4" @click="step--">上一步</el-button>
        <el-button v-if="step === 0" type="primary" :disabled="!w.name || !w.cat || !w.provider" @click="step = 1">下一步（合规与授权）</el-button>
        <el-button v-if="step === 1" type="primary" :disabled="!w.auth || !w.abroad || !w.owner" @click="step = 2">下一步（六维评估）</el-button>
        <el-button v-if="step === 2" type="warning" :disabled="w.veto" @click="startPipeline">提交评估并进入流水线</el-button>
        <el-button v-if="step === 3" type="primary" :disabled="pipeline.some(p => p.pct < 100)" @click="finish">确认上线</el-button>
        <el-button @click="wizard = false">{{ step === 4 ? '关闭' : '取消' }}</el-button>
      </template>
    </el-dialog>

    <!-- 字段映射 -->
    <el-dialog v-model="mapOpen" :title="'字段映射配置 · ' + (cur?.id || '')" width="680px">
      <el-table :data="mapRows" size="small">
        <el-table-column prop="s" label="源字段" width="150" /><el-table-column prop="m" label="业务含义" width="130" />
        <el-table-column prop="r" label="转换规则" min-width="200" /><el-table-column prop="t" label="标准字段" width="160" />
      </el-table>
      <template #footer><el-button type="warning" @click="mapOpen = false; $message.success('映射配置已保存 · 版本升级 · 变更留痕')">保存映射配置</el-button><el-button @click="mapOpen = false">关闭</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { SRCS, SRC_MAPS } from '../data/mock'

const kw = ref(''); const cat = ref('')
const cats = ['自有', '第三方', '海外']
const srcs = ref(SRCS.map(s => ({ ...s })))
const filteredSrcs = computed(() => srcs.value.filter(s =>
  (!kw.value || (s.id + s.name).toLowerCase().includes(kw.value.toLowerCase())) && (!cat.value || s.cat === cat.value)
))
function testConn(s) { ElMessage.success(`已发起连接测试：${s.id} TLS 握手 240ms · 认证通过 · 返回 20 行采样`) }
const mapOpen = ref(false); const cur = ref(null); const mapRows = ref([])
function mapping(s) {
  cur.value = s
  mapRows.value = (SRC_MAPS[s.id] || [['—', '—', '—', '—']]).map(r => ({ s: r[0], m: r[1], r: r[2], t: r[3] }))
  mapOpen.value = true
}
function toggleSrc(i) {
  const s = srcs.value[i]
  if (s.st === '已上线') { s.st = '已下线'; ElMessage.success(s.id + ' 已下线 · 已通知依赖方，变更审批留痕') }
  else { s.st = '已上线'; ElMessage.success(s.id + ' 已重新上线 · SLA 恢复监控') }
}

/* 接入向导 */
const wizard = ref(false); const step = ref(0)
const DIM_NAMES = ['覆盖度', '字段结构', '更新频率', '成本', '数据质量', '合规性']
const DIM_WEIGHTS = [0.2, 0.15, 0.15, 0.1, 0.2, 0.2]
const w = reactive({ name: '', cat: '海外', provider: '', cov: '', fields: '', freq: '月度', auth: '', abroad: '', use: '', owner: '', veto: false, dims: [82, 74, 68, 67, 78, 62] })
const score = computed(() => Math.round(w.dims.reduce((a, v, i) => a + v * DIM_WEIGHTS[i], 0) * 10) / 10)
const verdict = computed(() => {
  if (w.veto) return { cls: 'bad', text: '⛔ 建议拒绝（合规一票否决）', tip: '授权链路或出境路径存疑，一律不入流水线' }
  const s = score.value
  if (s >= 80) return { cls: 'ok', text: '✅ 建议接入', tip: '≥80：进入接入流水线' }
  if (s >= 60) return { cls: '', text: '⏸ 暂缓评估', tip: '60–79：可小规模试点（单国别试单），补齐短板后扩大' }
  return { cls: 'bad', text: '⛔ 建议拒绝', tip: '<60：ROI 或质量不达标，季度复评' }
})
const pipeline = ref([])
const layers = [
  { k: '贴源层 ODS', d: '原始落库 · 多语原文保留 · 留痕可回放', n: '全量' },
  { k: '明细层 DWD', d: '清洗标准化 · 实体归一 · 标准宽表', n: '187 字段' },
  { k: '汇总层 DWS', d: '衍生指标 · 主题汇总', n: '12 项' },
  { k: '应用层 ADS', d: '标签资产 · 评分卡输入 · 服务出口', n: '待打标' }
]
function startPipeline() {
  step.value = 3
  const v = verdict.value
  pipeline.value = [
    { t: '① 连接测试与采样', pct: 0, log: 'TLS 握手 · 采样 20 行' },
    { t: '② 批量接入（全量）', pct: 0, log: '全量拉取 · 多语原文落 ODS' },
    { t: '③ 清洗标准化 → DWD', pct: 0, log: '实体归一 · 字段映射映射到标准宽表' },
    { t: '④ 质量规则校验', pct: 0, log: '完整性/准确性/一致性 328 条规则' },
    { t: '⑤ 衍生指标 + 打标 → ADS', pct: 0, log: '标签体系接入 · 入模字段登记' }
  ]
  ElMessage.success(`评估结论已提交：${score.value} · ${v.text.replace(/[⛔✅⏸ ]/g, '')} · 流水线启动`)
  runPipeline(0)
}
function runPipeline(i) {
  if (i >= pipeline.value.length) return
  const p = pipeline.value[i]
  const timer = setInterval(() => {
    p.pct += 25
    if (p.pct >= 100) { p.pct = 100; clearInterval(timer); runPipeline(i + 1) }
  }, 220)
}
function finish() {
  step.value = 4
  const sid = 'S' + (srcs.value.length + 1)
  srcs.value.push({ id: sid, name: w.name, cat: w.cat, cov: w.cov || '—', fields: +w.fields || 0, freq: w.freq, q: '—', st: '已上线' })
}
</script>
