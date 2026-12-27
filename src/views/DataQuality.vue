<template>
  <div>
    <div class="page-head">
      <div class="page-title">数据质量</div>
      <div class="head-right search-bar">
        <el-input v-model="kw" placeholder="搜索告警" clearable style="width:180px" />
        <el-button type="primary" :icon="Search">搜索</el-button>
      </div>
    </div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">质量规则总数</div><div class="kpi-val">328</div><div class="kpi-delta mut">五类规则</div></div>
      <div class="kpi-card"><div class="kpi-label">今日执行</div><div class="kpi-val">1.2万次</div><div class="kpi-delta up">通过率 99.4%</div></div>
      <div class="kpi-card"><div class="kpi-label">待处理告警</div><div class="kpi-val" style="color:#b45309">{{ alerts.filter(a => !a.st.includes('闭环')).length }}</div><div class="kpi-delta warn">需处理</div></div>
      <div class="kpi-card"><div class="kpi-label">数据源异常</div><div class="kpi-val" style="color:#c63b22">1</div><div class="kpi-delta warn">S5 延迟 4h</div></div>
    </div>
    <el-row :gutter="14">
      <el-col :md="14">
        <el-card header="告警闭环（告警 → 认领 → 处理 → 办结 · 全程留痕）">
          <el-table :data="filteredAlerts" size="small" height="360">
            <el-table-column label="级别" width="70"><template #default="{ row }"><el-tag :type="row.lvl === '高' ? 'danger' : row.lvl === '中' ? 'warning' : 'primary'" size="small">{{ row.lvl }}</el-tag></template></el-table-column>
            <el-table-column prop="desc" label="告警" min-width="240" show-overflow-tooltip />
            <el-table-column label="责任人" width="140"><template #default="{ row }"><span v-if="row.owner === '—'" class="mut">待认领</span><template v-else>{{ row.owner }}</template></template></el-table-column>
            <el-table-column label="状态" width="110"><template #default="{ row }"><el-tag :type="row.st.includes('闭环') ? 'success' : row.st === '待认领' ? 'info' : 'warning'" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="90" fixed="right">
              <template #default="{ row, $index }">
                <el-link v-if="row.st === '待认领'" type="warning" @click="claim($index)">认领</el-link>
                <el-link v-else-if="!row.st.includes('闭环')" type="success" @click="done($index)">办结</el-link>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :md="10">
        <el-card header="质量规则库">
          <el-table :data="ruleLib" size="small" height="360">
            <el-table-column prop="k" label="规则类别" width="90" /><el-table-column prop="n" label="规则数" width="70" />
            <el-table-column prop="e" label="示例" min-width="180" show-overflow-tooltip />
            <el-table-column label="操作" width="70"><template #default><el-link type="primary" @click="$message.success('规则详情：命中数与通过率可下钻')">详情</el-link></template></el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
    <el-card header="数据血缘全景（任一环节可向上溯源、向下追责）" style="margin-top:14px">
      <div class="flow-row">
        <template v-for="(n, i) in LG_NODES" :key="i">
          <div class="flow-node" :class="{ on: pick === i }" @click="pick = i"><b>{{ n[0] }}</b><div class="mut" style="font-size:11px">{{ n[1] }}</div></div>
          <span v-if="i < LG_NODES.length - 1" class="flow-arrow">➜</span>
        </template>
      </div>
      <el-card shadow="never" style="margin-top:10px;background:#f6f9fc">
        <b style="color:#0f3468">{{ LG_NODES[pick][0] }}</b>
        <div style="font-size:12.5px;color:#5b6b84;margin-top:6px">{{ LG_NODES[pick][1] }}<br>{{ LG_NODES[pick][2] }}</div>
      </el-card>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { QALERTS_INIT, LG_NODES } from '../data/mock'
import { useRoleStore } from '../stores/role'

const role = useRoleStore()
const kw = ref('')
const alerts = ref(QALERTS_INIT.map(a => ({ ...a })))
const filteredAlerts = computed(() => alerts.value.filter(a => !kw.value || a.desc.toLowerCase().includes(kw.value.toLowerCase())))
function claim(i) { alerts.value[i].owner = role.info.un + '（当前视角）'; alerts.value[i].st = '处理中'; ElMessage.success('已认领 · 状态更新为「处理中」') }
function done(i) { alerts.value[i].st = '已闭环'; ElMessage.success('已办结闭环 · 处置记录留痕 12 个月') }
const ruleLib = [
  { k: '完整性', n: 86, e: '评分入模字段缺失率 <2%' },
  { k: '及时性', n: 54, e: 'S3 制裁名单延迟 <15min · S4 日更 T+1' },
  { k: '准确性', n: 92, e: '抽样 5% 与权威源一致率 ≥99%' },
  { k: '一致性', n: 58, e: '跨源实体归一（LEI/注册号）' },
  { k: '唯一性', n: 38, e: '实体 ID 唯一去重' }
]
const pick = ref(0)
</script>
