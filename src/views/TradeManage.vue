<template>
  <div>
    <div class="page-head"><div class="page-title">交易管理</div></div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">应收余额</div><div class="kpi-val">¥8,640万</div><div class="kpi-delta mut">涉及客商 214 家</div></div>
      <div class="kpi-card"><div class="kpi-label">逾期率</div><div class="kpi-val" style="color:#b45309">3.8%</div><div class="kpi-delta warn">▲ 环比 +0.6pct</div></div>
      <div class="kpi-card"><div class="kpi-label">催收回款率（30天）</div><div class="kpi-val" style="color:#1e8e3e">71.2%</div><div class="kpi-delta up">优先级模型驱动</div></div>
      <div class="kpi-card"><div class="kpi-label">坏账率（年化）</div><div class="kpi-val">0.9%</div><div class="kpi-delta up">▼ 评级反哺优化中</div></div>
    </div>
    <el-row :gutter="14" style="margin-bottom:14px">
      <el-col :md="8">
        <el-card header="逾期与应收 · 账龄分析">
          <el-table :data="aging" size="small">
            <el-table-column prop="k" label="账龄" width="100" /><el-table-column prop="v" label="金额" width="110" />
            <el-table-column prop="p" label="占比" width="80" /><el-table-column label="状态"><template #default="{ row }"><el-tag :type="row.t" size="small">{{ row.st }}</el-tag></template></el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :md="16">
        <el-card header="催收分析模型（优先级 · 回收概率 · 可直接发起催收）">
          <el-table :data="colls" size="small">
            <el-table-column prop="co" label="企业" min-width="160" />
            <el-table-column prop="amt" label="逾期" width="130" />
            <el-table-column label="回收概率" width="100"><template #default="{ row }"><b :style="{ color: row.prob >= 70 ? '#1e8e3e' : row.prob >= 50 ? '#b45309' : '#c63b22' }">{{ row.prob }}%</b></template></el-table-column>
            <el-table-column label="优先级" width="150"><template #default="{ row }"><el-tag :type="row.pri.startsWith('P1') ? 'danger' : row.pri.startsWith('P2') ? 'warning' : 'success'" size="small">{{ row.pri }}</el-tag></template></el-table-column>
            <el-table-column label="状态" width="90"><template #default="{ row }"><el-tag :type="row.st === '催收中' ? 'warning' : row.st === '已回款' ? 'success' : 'info'" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="150" fixed="right">
              <template #default="{ row, $index }">
                <div class="gap-actions">
                  <el-link v-if="row.st === '待催收'" type="warning" @click="start($index)">发起催收</el-link>
                  <el-link type="success" @click="paid($index)">记录回款</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="14" style="margin-bottom:14px">
      <el-col :md="12">
        <el-card header="坏账与损失归因（复盘评级准确性 → 反哺模型优化）">
          <el-table :data="losses" size="small">
            <el-table-column prop="k" label="案例" min-width="150" /><el-table-column prop="pre" label="评级预判" width="100" />
            <el-table-column label="实际结果" width="150"><template #default="{ row }"><el-tag :type="row.ok ? 'success' : 'danger'" size="small">{{ row.res }}</el-tag></template></el-table-column>
            <el-table-column prop="why" label="归因" min-width="200" show-overflow-tooltip />
          </el-table>
        </el-card>
      </el-col>
      <el-col :md="12">
        <el-card header="历史合作档案（交易实绩 / 履约记录作为下一轮评估输入）">
          <el-table :data="histories" size="small">
            <el-table-column prop="co" label="企业" min-width="160" /><el-table-column prop="tx" label="交易实绩" width="130" />
            <el-table-column label="履约记录" width="140"><template #default="{ row }"><el-tag :type="row.ok ? 'success' : row.warn ? 'warning' : 'danger'" size="small">{{ row.perf }}</el-tag></template></el-table-column>
            <el-table-column prop="next" label="下一轮输入" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
    <el-card header="交易订单（报告 / API / 监控 全部订单）">
      <el-table :data="orders" size="small" height="260">
        <el-table-column label="订单号" width="170"><template #default="{ row }"><span class="link-text mono" @click="track(row)">{{ row.no }}</span></template></el-table-column>
        <el-table-column prop="time" label="时间" width="100" /><el-table-column prop="prod" label="产品" min-width="140" />
        <el-table-column prop="co" label="标的企业" min-width="170" show-overflow-tooltip /><el-table-column prop="amt" label="金额" width="100" />
        <el-table-column prop="pay" label="支付方式" width="90" />
        <el-table-column label="状态" width="130"><template #default="{ row }"><el-tag size="small" :type="row.st.includes('已') ? 'success' : 'warning'">{{ row.st }}</el-tag></template></el-table-column>
        <el-table-column label="操作" width="100" fixed="right"><template #default><el-link type="primary" @click="$message.success('订单明细与电子发票已发送至预留邮箱')">详情/发票</el-link></template></el-table-column>
      </el-table>
    </el-card>
    <el-dialog v-model="trackOpen" :title="'订单流转轨迹 · ' + trackNo" width="500px">
      <el-timeline><el-timeline-item v-for="s in trackSteps" :key="s[0]" :timestamp="s[0]">{{ s[1] }}</el-timeline-item></el-timeline>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { COLLS_INIT, TRADE_ORDERS_INIT } from '../data/mock'

const aging = [
  { k: '信用期内', v: '¥7,240万', p: '83.8%', st: '正常', t: 'success' },
  { k: '1–30 天', v: '¥620万', p: '7.2%', st: '关注', t: 'warning' },
  { k: '31–90 天', v: '¥510万', p: '5.9%', st: '催收中', t: 'warning' },
  { k: '90 天以上', v: '¥270万', p: '3.1%', st: '法务介入 2 家', t: 'danger' }
]
const colls = ref(COLLS_INIT.map(c => ({ ...c })))
function start(i) { colls.value[i].st = '催收中'; ElMessage.success('催收任务已发起 · 策略「' + colls.value[i].pri + '」· 已派发催收专员') }
function paid(i) { colls.value[i].st = '已回款'; ElMessage.success('回款已登记 · 履约记录已写入历史合作档案') }
const losses = [
  { k: 'Andes Mining', pre: 'D（事前）', res: '预判准确', ok: true, why: '敞口已压降 · 损失 ¥0' },
  { k: 'PT Bumi Raya', pre: 'B（事前）', res: '违约 · 损失 ¥96万', ok: false, why: '漏判关联担保 → 已新增担保链入模指标' }
]
const histories = [
  { co: 'Muster Maschinenbau', tx: '48 单 · ¥2,340万', perf: '零逾期', ok: true, next: '可上调账期' },
  { co: 'Everest Trading FZE', tx: '21 单 · ¥860万', perf: '逾期 1 次（12 天）', warn: true, next: '维持账期' },
  { co: 'Anatolia Metals', tx: '9 单 · ¥420万', perf: '逾期 2 次', ok: false, next: '转现款 + 补担保' }
]
const orders = ref(TRADE_ORDERS_INIT.map(o => ({ ...o })))
const trackOpen = ref(false); const trackNo = ref(''); const trackSteps = ref([])
function track(row) {
  trackNo.value = row.no
  trackSteps.value = [['12-21 09:40', '订单受理 · 用途限定声明留痕'], ['12-21 09:41', '数据归集 / 排产'], ['12-21 10:18', '质检通过 · 交付归档']]
  trackOpen.value = true
}
</script>
