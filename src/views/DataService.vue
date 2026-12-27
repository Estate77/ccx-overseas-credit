<template>
  <div>
    <div class="page-head">
      <div class="page-title">数据服务</div>
      <div class="head-right search-bar">
        <el-input v-model="kw" placeholder="搜索服务" clearable style="width:180px" />
        <el-button type="primary" :icon="Search">搜索</el-button>
      </div>
    </div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">已发布服务</div><div class="kpi-val">{{ svcs.filter(s => s.st === '已发布').length }}</div><div class="kpi-delta mut">API 31 · 报告 8 · 监控 4 · MCP 3</div></div>
      <div class="kpi-card"><div class="kpi-label">本月调用量</div><div class="kpi-val">128.4万</div><div class="kpi-delta up">▲ 环比 +12.6%</div></div>
      <div class="kpi-card"><div class="kpi-label">订阅客户</div><div class="kpi-val">87</div><div class="kpi-delta mut">银行 24 · 券商 15 · 企业 42 · 政府 6</div></div>
      <div class="kpi-card"><div class="kpi-label">SLA 达成</div><div class="kpi-val" style="color:#1e8e3e">99.96%</div><div class="kpi-delta up">目标 99.9%</div></div>
    </div>
    <el-card header="数据服务目录（上下线切换即时生效 · 下线需确认依赖方）">
      <el-table :data="filtered" size="small" height="430">
        <el-table-column label="服务" min-width="160"><template #default="{ row }"><b>{{ row.name }}</b></template></el-table-column>
        <el-table-column label="类型" width="80"><template #default="{ row }"><el-tag size="small">{{ row.type }}</el-tag></template></el-table-column>
        <el-table-column prop="proto" label="协议" width="130" />
        <el-table-column prop="sla" label="SLA" min-width="150" />
        <el-table-column prop="calls" label="本月调用" width="100" />
        <el-table-column label="状态" width="90"><template #default="{ row }"><el-tag :type="row.st === '已发布' ? 'success' : row.st === '灰度中' ? 'warning' : 'info'" size="small">{{ row.st }}</el-tag></template></el-table-column>
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row, $index }">
            <div class="gap-actions">
              <el-link type="primary" @click="detail(row)">详情</el-link>
              <el-link v-if="row.st === '灰度中'" type="warning" @click="promote($index)">转正发布</el-link>
              <el-link v-else :type="row.st === '已发布' ? 'danger' : 'success'" @click="toggle($index)">{{ row.st === '已发布' ? '下线' : '上线' }}</el-link>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <el-dialog v-model="open" :title="'服务详情 · ' + (cur?.name || '')" width="560px">
      <el-descriptions :column="2" border size="small" v-if="cur">
        <el-descriptions-item label="协议">{{ cur.proto }}</el-descriptions-item>
        <el-descriptions-item label="SLA"><span class="mono">{{ cur.sla }}</span></el-descriptions-item>
        <el-descriptions-item label="依赖方">{{ cur.dep }}</el-descriptions-item>
        <el-descriptions-item label="本月调用">{{ cur.calls }}</el-descriptions-item>
        <el-descriptions-item label="鉴权与限流" :span="2">机构级 API Key · QPS/日配额按套餐 · 全调用留痕 12 个月</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { SVCS } from '../data/mock'

const kw = ref('')
const svcs = ref(SVCS.map(s => ({ ...s })))
const filtered = computed(() => svcs.value.filter(s => !kw.value || s.name.toLowerCase().includes(kw.value.toLowerCase())))
const open = ref(false); const cur = ref(null)
function detail(s) { cur.value = s; open.value = true }
function promote(i) { svcs.value[i].st = '已发布'; ElMessage.success('已转正发布 · 目录可见 · 计费策略已绑定') }
function toggle(i) {
  const s = svcs.value[i]
  if (s.st === '已发布') { s.st = '已下线'; ElMessage.success(s.name + ' 已下线 · 已通知依赖方，变更审批留痕') }
  else { s.st = '已发布'; ElMessage.success(s.name + ' 已重新发布上线') }
}
</script>
