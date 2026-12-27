<template>
  <div>
    <div class="page-head"><div class="page-title">运营管理</div></div>
    <el-card header="订单流转与质检（T+1~9 工作日 SLA · 点击订单号查看流转轨迹）" style="margin-bottom:14px">
      <el-table :data="flows" size="small" height="320">
        <el-table-column label="订单号" width="170"><template #default="{ row }"><span class="link-text mono" @click="flowDetail(row)">{{ row.no }}</span></template></el-table-column>
        <el-table-column prop="prod" label="产品" width="110" />
        <el-table-column prop="node" label="当前节点" min-width="150" />
        <el-table-column prop="sla" label="SLA" width="140" />
        <el-table-column label="质检" min-width="170"><template #default="{ row }"><el-tag :type="qcType(row.qc)" size="small">{{ row.qc }}</el-tag></template></el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row, $index }">
            <div class="gap-actions">
              <el-link v-if="row.qc.startsWith('质检退回')" type="warning" @click="reQc($index)">复核</el-link>
              <el-link type="primary" @click="flowDetail(row)">流转轨迹</el-link>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <el-row :gutter="14">
      <el-col :md="12">
        <el-card header="SLA 与异常升级">
          <el-table :data="slas" size="small">
            <el-table-column prop="p" label="产品" min-width="130" /><el-table-column prop="sla" label="SLA" width="140" />
            <el-table-column prop="rate" label="准时率" width="80" /><el-table-column prop="esc" label="异常升级" min-width="180" />
          </el-table>
        </el-card>
      </el-col>
      <el-col :md="12">
        <el-card header="效果度量">
          <div class="kpi-grid" style="margin:0">
            <div class="kpi-card"><div class="kpi-label">评级准确率</div><div class="kpi-val">91.2%</div></div>
            <div class="kpi-card"><div class="kpi-label">预警命中率</div><div class="kpi-val">87.5%</div></div>
            <div class="kpi-card"><div class="kpi-label">额度使用效率</div><div class="kpi-val">76%</div></div>
            <div class="kpi-card"><div class="kpi-label">模型 KS 值</div><div class="kpi-val">0.42</div></div>
            <div class="kpi-card"><div class="kpi-label">专家一致率</div><div class="kpi-val">89%</div></div>
            <div class="kpi-card"><div class="kpi-label">准时交付率</div><div class="kpi-val">98.6%</div></div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-dialog v-model="flowOpen" :title="'订单流转轨迹 · ' + (cur?.no || '')" width="520px">
      <el-timeline><el-timeline-item v-for="s in cur?.steps || []" :key="s[0]" :timestamp="s[0]">{{ s[1] }}</el-timeline-item></el-timeline>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { FLOWS } from '../data/mock'

const flows = ref(FLOWS.map(f => ({ ...f, steps: [...f.steps] })))
function qcType(q) { return q === '质检通过' ? 'success' : q.startsWith('质检退回') ? 'danger' : q.startsWith('待终审') ? 'primary' : 'warning' }
const flowOpen = ref(false); const cur = ref(null)
function flowDetail(row) { cur.value = row; flowOpen.value = true }
function reQc(i) {
  const f = flows.value[i]
  f.qc = '重新提检 · 质检中'
  f.steps.push(['12-21 11:40', '财务冲突已与 S1 源核对修正 · 重新提检'])
  ElMessage.success(f.no + ' 已重新提检 · 双人质检进行中')
}
const slas = [
  { p: '实时报告', sla: '即时（≤50 分钟）', rate: '99.8%', esc: '超时自动转人工 + 补偿券' },
  { p: '综合信用报告', sla: 'T+1 ~ 3', rate: '98.9%', esc: 'T+3 未交付升级运营经理' },
  { p: '信用调查报告', sla: 'T+4 ~ 7', rate: '98.1%', esc: '派单质检查因 · 闭环复盘' },
  { p: '实地 / 增值报告', sla: 'T+7 ~ 9', rate: '97.6%', esc: '分析师终审 · 双签出件' }
]
</script>
