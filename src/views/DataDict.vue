<template>
  <div>
    <div class="page-head">
      <div class="page-title">数据字典</div>
      <div class="head-right search-bar">
        <el-input v-model="kw" placeholder="当前页签内检索" clearable style="width:200px" />
        <el-button type="primary" :icon="Search">搜索</el-button>
      </div>
    </div>
    <el-card>
      <el-tabs v-model="tab">
        <!-- 标准字段字典 -->
        <el-tab-pane label="📚 标准字段字典" name="dict">
          <el-table :data="filteredDict" size="small" height="430">
            <el-table-column prop="f" label="标准字段（EN）" width="180" /><el-table-column prop="cn" label="中文名" width="170" />
            <el-table-column prop="ty" label="类型" width="90" />
            <el-table-column label="来源（点击溯源）" width="160"><template #default="{ row }"><span class="link-text" @click="trace(row.src)">{{ row.src }}</span></template></el-table-column>
            <el-table-column prop="freq" label="更新频率" width="90" />
            <el-table-column label="合规标签" width="100"><template #default="{ row }"><el-tag :type="row.tag === '敏感' ? 'danger' : row.tag === '内部' ? 'warning' : 'success'" size="small">{{ row.tag }}</el-tag></template></el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 字段映射与口径 -->
        <el-tab-pane label="🔀 字段映射与口径" name="map">
          <el-table :data="filteredMaps" size="small" height="430">
            <el-table-column prop="s" label="源字段（原文）" width="170" /><el-table-column prop="r" label="转换规则" min-width="260" show-overflow-tooltip />
            <el-table-column prop="t" label="标准字段" width="160" />
            <el-table-column label="状态" width="110"><template #default="{ row }"><el-tag :type="row.ok ? 'success' : row.warn ? 'warning' : 'info'" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="90" fixed="right"><template #default><el-link type="primary" @click="$message.success('映射规则详情：版本化 · 责任人 · 裁决记录可查')">规则</el-link></template></el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 指标体系 -->
        <el-tab-pane label="📊 指标体系（1,200+）" name="ind">
          <el-row :gutter="14">
            <el-col :span="10">
              <el-table :data="indList" size="small" height="430" highlight-current-row @row-click="r => (curInd = r)">
                <el-table-column prop="n" label="指标" min-width="150" /><el-table-column prop="dim" label="维度" width="110" />
                <el-table-column prop="ok" label="验证" width="80"><template #default="{ row }"><el-tag :type="row.ok.includes('剔除') ? 'info' : 'success'" size="small">{{ row.ok.slice(0, 2) }}</el-tag></template></el-table-column>
              </el-table>
            </el-col>
            <el-col :span="14">
              <el-descriptions :column="1" border size="small" v-if="curInd" style="background:#fbfaf6">
                <el-descriptions-item label="口径定义">{{ curInd.d }}</el-descriptions-item>
                <el-descriptions-item label="可解释性验证">{{ curInd.ok }} · 100万+ 样本分层验证</el-descriptions-item>
                <el-descriptions-item label="映射字段"><span class="mono">{{ curInd.map }}</span></el-descriptions-item>
                <el-descriptions-item label="来源 / 频率">{{ curInd.src }} · {{ curInd.freq }}</el-descriptions-item>
                <el-descriptions-item label="入模状态">{{ curInd.ok.includes('剔除') ? '未入模（可解释性验证剔除）' : '评分卡 ovs-scorecard-2.4 · 维度得分可下钻' }}</el-descriptions-item>
                <el-descriptions-item label="指标血缘"><el-link type="primary" :underline="false" @click="lineage(curInd)">查看血缘链路 →</el-link></el-descriptions-item>
              </el-descriptions>
            </el-col>
          </el-row>
        </el-tab-pane>

        <!-- 数据血缘 -->
        <el-tab-pane label="🕸️ 数据血缘" name="lineage">
          <div style="display:flex;justify-content:flex-end;margin-bottom:10px">
            <el-select v-model="lgKey" style="width:280px" @change="renderIndLg">
              <el-option v-for="(v, k) in IND_LG" :key="k" :label="v.name" :value="k" />
            </el-select>
          </div>
          <div class="flow-row" style="margin-bottom:12px">
            <template v-for="(nd, i) in curLgChain" :key="i">
              <div class="flow-node"><el-tag size="small" type="warning" effect="plain">{{ i + 1 }} · {{ nd.t }}</el-tag><b>{{ nd.n }}</b><div class="mut" style="font-size:11.5px;margin-top:3px">{{ nd.d }}</div></div>
              <span v-if="i < curLgChain.length - 1" class="flow-arrow">➜</span>
            </template>
          </div>
          <el-alert type="info" :closable="false"><b>下游影响与责任：</b>{{ curLgDown }}</el-alert>
          <div style="font-size:13px;font-weight:600;color:#0f3468;margin:16px 0 8px">全链路总览（点击节点查看详情）</div>
          <div class="flow-row">
            <template v-for="(n, i) in LG_NODES" :key="i">
              <div class="flow-node" :class="{ on: lgPickIdx === i }" @click="lgPickIdx = i"><b>{{ n[0] }}</b><div class="mut" style="font-size:11px">{{ n[1] }}</div></div>
              <span v-if="i < LG_NODES.length - 1" class="flow-arrow">➜</span>
            </template>
          </div>
          <el-card shadow="never" style="margin-top:10px;background:#f6f9fc">
            <b style="color:#0f3468">{{ LG_NODES[lgPickIdx][0] }}</b>
            <div style="font-size:12.5px;white-space:pre-wrap;color:#5b6b84;margin-top:6px">{{ LG_NODES[lgPickIdx][1] + '\n' + LG_NODES[lgPickIdx][2] }}</div>
          </el-card>
        </el-tab-pane>

        <!-- API 工厂 -->
        <el-tab-pane label="🔌 API 工厂" name="api">
          <el-row :gutter="16">
            <el-col :span="10">
              <div v-for="a in apis" :key="a.u" class="flow-node" style="margin:0 0 8px;display:flex;align-items:center;gap:10px" :style="curApi === a ? 'border-color:#0f3468;background:#eaf1fa' : ''" @click="curApi = a">
                <el-tag size="small" :type="a.m === 'POST' ? 'success' : 'primary'">{{ a.m }}</el-tag>
                <div><span class="mono">{{ a.u }}</span><div class="mut" style="font-size:11px">{{ a.d }}</div></div>
              </div>
            </el-col>
            <el-col :span="14">
              <div class="code-block" style="margin-bottom:10px">{{ curApi.req }}</div>
              <el-button type="warning" style="width:100%" :loading="apiLoading" @click="apiSend">▶ 发送请求</el-button>
              <div v-if="apiResp" class="code-block" style="margin-top:10px">{{ apiResp }}</div>
            </el-col>
          </el-row>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 溯源 -->
    <el-dialog v-model="traceOpen" :title="'字段来源追溯 · ' + traceKey" width="440px">
      <el-descriptions :column="1" border size="small">
        <el-descriptions-item v-for="(l, i) in traceRows" :key="i" :label="traceLabels[i]">{{ i + 1 }}. {{ l }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { DICT_FIELDS, TRACE, IND_LG, LG_NODES } from '../data/mock'

const tab = ref('dict'); const kw = ref('')
const dictRows = DICT_FIELDS.map(r => ({ f: r[0], cn: r[1], ty: r[2], src: r[3], freq: r[4], tag: r[5] }))
const filteredDict = computed(() => dictRows.filter(r => !kw.value || (r.f + r.cn + r.src).toLowerCase().includes(kw.value.toLowerCase())))
const mapRows = [
  { s: 'Revenue_FY (LCY)', r: '财年对齐自然年 + FX 月末汇率折算 USD', t: 'revenue_fy_usd', st: '已生效', ok: true },
  { s: 'UBO_Ownership_Pct', r: '逐层相乘加总 · ≥25% 披露 · 穿透至自然人', t: 'ultimate_bo_pct', st: '已生效', ok: true },
  { s: 'Sanction_List_Name', r: '归一 + 别名模糊匹配（阈值 0.9）', t: 'sanction_entity', st: '已生效', ok: true },
  { s: 'Fiscal_Year_End', r: '两源口径冲突：S1 财年制 vs S2 自然年制 → 人工裁决', t: 'fye_aligned', st: '冲突待裁决', warn: true },
  { s: 'Employee_Band', r: '区间枚举映射到统一 7 档', t: 'employee_band', st: '已生效', ok: true },
  { s: 'estado (西语)', r: '枚举映射：ACTIVO→正常 等 5 档', t: 'status', st: '待生效 · 随 S9 上架', ok: false }
]
const filteredMaps = computed(() => mapRows.filter(r => !kw.value || (r.s + r.r + r.t).toLowerCase().includes(kw.value.toLowerCase())))

const indList = [
  { n: '成立年限', dim: '运营实力', d: '分箱 [0,3)/[3,10)/[10,20)/[20+]，违约概率单调递减', map: 'establish_year', src: 'S1/S2 登记数据', freq: '年度', ok: '通过（单调+常识）' },
  { n: '注册资本变更次数', dim: '运营实力', d: '近24个月注册资本减少/增加次数', map: 'reg_cap_change_cnt', src: 'S1/S8', freq: '事件', ok: '剔除（方向违背常识）' },
  { n: '近1年法代变更次数', dim: '运营实力', d: '法定代表人变更频次', map: 'legal_rep_change_1y', src: 'S1', freq: '事件', ok: '通过（单调）' },
  { n: '净资产收益率', dim: '财务表现', d: '净利润/平均净资产', map: 'roe', src: 'S1 财务', freq: '年度', ok: '通过' },
  { n: '流动比率', dim: '财务表现', d: '流动资产/流动负债', map: 'current_ratio', src: 'S1/S2', freq: '年度', ok: '通过' },
  { n: '制裁命中', dim: '调整项', d: '10+ 组织清单命中（含间接传导）', map: 'sanction_hit', src: 'S3', freq: '实时', ok: '触发即 NR' },
  { n: '近6月是否M4逾期', dim: '交易标签', d: '交易场景逾期≥90天标记', map: 'm4_overdue_6m', src: '客户交易数据', freq: '月度', ok: '通过' }
]
const curInd = ref(indList[0])

const traceLabels = ['源系统', '原始字段', '转换规则', '责任人/组', '合规状态']
const traceOpen = ref(false); const traceKey = ref(''); const traceRows = ref([])
function trace(k) { const d = TRACE[k]; if (!d) return; traceKey.value = k; traceRows.value = d; traceOpen.value = true }

/* 血缘 */
const lgKey = ref('establish_year')
const curLgChain = computed(() => IND_LG[lgKey.value]?.chain || [])
const curLgDown = computed(() => IND_LG[lgKey.value]?.down || '')
function lineage(ind) {
  const k = Object.keys(IND_LG).find(k => IND_LG[k].name.includes(ind.map))
  if (k) { lgKey.value = k; tab.value = 'lineage' }
  else ElMessage.info('该指标的血缘链路：' + ind.src + ' → 清洗标准化 → 标签打标 → 评分卡 → 产品输出')
}
const lgPickIdx = ref(0)

/* API 工厂 */
const apis = [
  { m: 'GET', u: '/api/v2/company/profile', d: '企业全景查询 · SLA 99.95%', req: 'GET /api/v2/company/profile?id=DE-HRB123456\nAuthorization: Bearer sk-****-****\nX-Request-Id: req-20261221-0007' },
  { m: 'GET', u: '/api/v2/sanctions/screen', d: '制裁筛查 · 实时', req: 'GET /api/v2/sanctions/screen?entity=Muster Trading GmbH\nAuthorization: Bearer sk-****-****' },
  { m: 'POST', u: '/api/v2/report/orders', d: '报告下单 · 幂等 · 回调交付', req: 'POST /api/v2/report/orders\n{ "id": "DE-HRB123456", "tier": "express" }' }
]
const curApi = ref(apis[0]); const apiLoading = ref(false); const apiResp = ref('')
function apiSend() {
  apiLoading.value = true; apiResp.value = ''
  setTimeout(() => {
    apiLoading.value = false
    apiResp.value = '{ "code": 0,\n  "data": {\n    "company_name_en": "Muster Maschinenbau GmbH",\n    "credit_score": 72, "grade": "B+",\n    "sanction_hit": "INDIRECT_8PCT_REVIEW",\n    "ultimate_bo_name": "Dr. Heinrich Muster"\n  },\n  "provenance": ["S1","S2","S3"],\n  "confidence": 0.93 }'
  }, 700)
}
</script>
