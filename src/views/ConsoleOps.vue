<template>
  <div>
    <div class="page-head"><div class="page-title">运营分析</div></div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">本月收入</div><div class="kpi-val">¥486万</div><div class="kpi-delta mut">API 42% · 报告 31% · 监控 18% · 咨询 9%</div></div>
      <div class="kpi-card"><div class="kpi-label">续费率 / 流失率</div><div class="kpi-val">92% / 5%</div><div class="kpi-delta up">续费 ▲ 3pct</div></div>
      <div class="kpi-card"><div class="kpi-label">工单（本月）</div><div class="kpi-val">87</div><div class="kpi-delta up">SLA 达成 96% · 满意度 4.7/5</div></div>
      <div class="kpi-card"><div class="kpi-label">欠费客户</div><div class="kpi-val" style="color:#b45309">2</div><div class="kpi-delta warn">停服策略：逾期 30 天只读</div></div>
    </div>
    <el-row :gutter="14" style="margin-bottom:14px">
      <el-col :md="8">
        <el-card header="销售漏斗">
          <el-table :data="funnel" size="small">
            <el-table-column prop="k" label="阶段" width="90" /><el-table-column prop="n" label="数量" width="80" /><el-table-column prop="r" label="转化" width="80" />
          </el-table>
        </el-card>
      </el-col>
      <el-col :md="16">
        <el-card header="对账结算（API 按小时出账 · 次月 5 日自动对账单）">
          <el-table :data="settle" size="small">
            <el-table-column prop="k" label="维度" width="110" /><el-table-column prop="d" label="情况" min-width="220" />
            <el-table-column label="操作" width="110"><template #default="{ row }"><el-link type="primary" @click="$message.success(row.act)">{{ row.btn }}</el-link></template></el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
    <el-card header="工单处理（认领 → 处理 → 办结 · 高频问题回流产品需求池）">
      <el-table :data="tickets" size="small">
        <el-table-column prop="no" label="工单号" width="110" /><el-table-column prop="title" label="事项" min-width="240" />
        <el-table-column prop="cat" label="类别" width="100" />
        <el-table-column label="状态" width="140"><template #default="{ row }"><el-tag :type="row.st.includes('待认领') ? 'info' : row.st.includes('处理中') ? 'warning' : 'success'" size="small">{{ row.st }}</el-tag></template></el-table-column>
        <el-table-column label="操作" width="140" fixed="right">
          <template #default="{ row, $index }">
            <div class="gap-actions">
              <el-link v-if="row.st.includes('待认领')" type="warning" @click="claim($index)">认领</el-link>
              <el-link v-else-if="row.st.includes('处理中')" type="success" @click="done($index)">办结</el-link>
              <el-link type="primary" @click="$message.success(row.no + ' 工单详情：时间 · 环节 · 依据 · 判断逻辑全部可查')">详情</el-link>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { OPS_TICKETS } from '../data/mock'
import { useRoleStore } from '../stores/role'

const role = useRoleStore()
const funnel = [
  { k: '线索', n: 412, r: '—' }, { k: '商机', n: 42, r: '10.2%' }, { k: '方案报价', n: 18, r: '42.9%' }, { k: '成交', n: 9, r: '50%' }
]
const settle = [
  { k: '超量客户', d: '2 家连续 3 月达配额 95%+', btn: '发起升配', act: '升配谈判任务已创建 · 分配归属销售' },
  { k: '亏损客户', d: '1 家定制成本超收（C-0058）', btn: '申请调价', act: '调价申请已提交 · 走大额折扣审批链' },
  { k: '渠道返佣', d: '12 月待结 ¥14.2万（华南代理商 B）', btn: '生成结算单', act: '结算单已生成并发起财务复核' },
  { k: '对账开票', d: '11 月对账单已出', btn: '发送对账单', act: '对账单与电子发票已发送客户邮箱' }
]
const tickets = ref(OPS_TICKETS.map(t => ({ ...t })))
function claim(i) { tickets.value[i].st = '处理中 · ' + role.info.un; ElMessage.success('已由您认领') }
function done(i) { tickets.value[i].st = '已闭环'; ElMessage.success('已办结闭环 · 根因与解决方案已归档') }
</script>
