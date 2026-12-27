<template>
  <div>
    <div class="page-head">
      <div class="page-title">平台总览</div>
      <div class="head-right">
        <span class="page-sub">上午好，{{ roleInfo.un }} · 今天有 <b style="color:#b45309">3 项待办</b> 需要处理</span>
      </div>
    </div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">动态监控企业</div><div class="kpi-val">1,842</div><div class="kpi-delta warn">本周新增风险事件 17</div></div>
      <div class="kpi-card"><div class="kpi-label">本月 API 调用</div><div class="kpi-val">128.4万</div><div class="kpi-delta up">▲ 环比 +12.6%</div></div>
      <div class="kpi-card"><div class="kpi-label">报告交付（本月）</div><div class="kpi-val">3,216 份</div><div class="kpi-delta up">准时交付率 98.6%</div></div>
      <div class="kpi-card"><div class="kpi-label">全球数据覆盖</div><div class="kpi-val">200+ 国家</div><div class="kpi-delta up">5.2亿 企业 · 600+ 字段</div></div>
    </div>
    <el-row :gutter="14">
      <el-col :md="12">
        <el-card header="我的待办（点击处理）">
          <el-table :data="todos" size="small">
            <el-table-column label="优先级" width="80"><template #default="{ row }"><el-tag :type="row.pr === '高' ? 'danger' : 'warning'" size="small">{{ row.pr }}</el-tag></template></el-table-column>
            <el-table-column prop="t" label="事项" min-width="220" />
            <el-table-column prop="cat" label="类型" width="90" />
            <el-table-column label="操作" width="90"><template #default="{ row }"><el-link type="primary" @click="goTodo(row)">{{ row.act }} →</el-link></template></el-table-column>
          </el-table>
          <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap">
            <el-button type="primary" @click="$router.push('/product/company')">🏢 查海外企业</el-button>
            <el-button type="primary" plain @click="$router.push('/product/reports')">📄 信用报告</el-button>
            <el-button @click="$router.push('/product/ai')">🤖 AI助手</el-button>
            <el-button @click="$router.push('/product/monitor')">🔔 动态监控</el-button>
          </div>
        </el-card>
        <el-card header="最新消息通知" style="margin-top:14px">
          <div v-for="n in NOTIFY.slice(0, 4)" :key="n.title" style="display:flex;gap:9px;padding:7px 0;border-bottom:1px dashed #e8edf3;align-items:flex-start">
            <el-tag :type="tagType(n.t)" size="small" style="flex-shrink:0">{{ n.t }}</el-tag>
            <div style="flex:1;min-width:0">
              <div style="font-size:12.5px;font-weight:600" :style="{ color: n.read ? '#5b6b84' : '#0f3468' }">{{ n.read ? '' : '● ' }}{{ n.title }}</div>
              <div class="mut" style="font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ n.d }}</div>
            </div>
          </div>
          <div style="text-align:right;margin-top:8px"><el-button size="small" @click="$router.push('/notify')">进入消息中心</el-button></div>
        </el-card>
      </el-col>
      <el-col :md="12">
        <el-card header="近 30 日标准化服务调用趋势">
          <div ref="chartEl" style="height:230px"></div>
        </el-card>
        <el-card header="我监控的企业（按风险分排序）" style="margin-top:14px">
          <el-table :data="sorted" size="small" @row-click="r => $router.push('/product/company/' + r.id)" style="cursor:pointer">
            <el-table-column prop="name" label="企业" min-width="200" show-overflow-tooltip />
            <el-table-column label="国家" width="90"><template #default="{ row }">{{ row.flag }} {{ row.country }}</template></el-table-column>
            <el-table-column label="评级" width="70"><template #default="{ row }"><span class="grade-badge" :class="gradeClass(row.grade)">{{ row.grade }}</span></template></el-table-column>
            <el-table-column prop="score" label="评分" width="60" />
            <el-table-column label="风险提示" min-width="150"><template #default="{ row }"><el-tag :type="row.warnType" size="small" effect="plain">{{ row.warn }}</el-tag></template></el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts'
import { COMPANIES, gradeClass, NOTIFY } from '../data/mock'
import { useRoleStore } from '../stores/role'

const router = useRouter()
const role = useRoleStore()
const roleInfo = computed(() => role.info)
const sorted = computed(() => [...COMPANIES].sort((a, b) => a.score - b.score))
const todos = [
  { pr: '高', t: 'Muster 公司欧盟制裁关联方人工复核（间接持股 8%）', cat: '合规复核', act: '去处理', to: '/product/monitor' },
  { pr: '高', t: 'S5 付款表现源延迟 4h，已切备用源待验证', cat: '数据治理', act: '查看告警', to: '/data/quality' },
  { pr: '中', t: 'Sao Paulo Comercio 增值报告分析师终审', cat: '报告交付', act: '去终审', to: '/trade/ops' }
]
function goTodo(row) { router.push(row.to) }
function tagType(t) { return { 预警: 'danger', 审批: 'warning', 营销: 'info' }[t] || 'primary' }

const chartEl = ref(null)
let chart
onMounted(() => {
  chart = echarts.init(chartEl.value)
  chart.setOption({
    grid: { left: 44, right: 16, top: 30, bottom: 26 },
    tooltip: { trigger: 'axis' },
    legend: { data: ['API / 数据服务', '报告与监控类'], right: 10, top: 0, textStyle: { fontSize: 11 } },
    xAxis: { type: 'category', data: Array.from({ length: 30 }, (_, i) => `${i + 1}日`), axisLabel: { interval: 6, fontSize: 10 } },
    yAxis: { type: 'value', axisLabel: { fontSize: 10 } },
    series: [
      { name: 'API / 数据服务', type: 'line', smooth: true, symbol: 'none', data: [2.6, 2.7, 2.5, 2.9, 2.8, 3.1, 3.0, 3.3, 3.2, 3.5, 3.4, 3.7, 3.6, 3.4, 3.6, 3.9, 3.8, 3.6, 3.8, 4.0, 3.9, 4.1, 4.0, 4.2, 4.1, 4.3, 4.2, 4.4, 4.3, 4.3].map(v => v * 10000), lineStyle: { color: '#c9a063', width: 2.5 }, areaStyle: { color: 'rgba(201,160,99,.14)' }, itemStyle: { color: '#c9a063' } },
      { name: '报告与监控类', type: 'line', smooth: true, symbol: 'none', data: [2.4, 2.5, 2.3, 2.6, 2.5, 2.8, 2.7, 2.9, 2.8, 3.0, 2.9, 3.1, 3.0, 2.9, 3.0, 3.2, 3.1, 3.0, 3.1, 3.3, 3.2, 3.4, 3.3, 3.5, 3.4, 3.6, 3.5, 3.7, 3.6, 3.6].map(v => v * 10000), lineStyle: { color: '#1e5aa8', width: 2, type: 'dashed' }, itemStyle: { color: '#1e5aa8' } }
    ]
  })
  window.addEventListener('resize', resize)
})
function resize() { chart?.resize() }
onBeforeUnmount(() => window.removeEventListener('resize', resize))
</script>
