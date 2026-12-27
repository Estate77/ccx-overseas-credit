<template>
  <div>
    <div class="page-head">
      <div class="page-title">信用评估</div>
      <div class="head-right">
        <el-button type="warning" size="small" @click="quotaOpen = true">🧮 在线额度测算（Muster 示例）</el-button>
      </div>
    </div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">已评级主体</div><div class="kpi-val">1,690</div><div class="kpi-delta mut">模型 ovs-scorecard-2.4</div></div>
      <div class="kpi-card"><div class="kpi-label">评级准确率</div><div class="kpi-val">91.2%</div><div class="kpi-delta up">坏账复盘验证</div></div>
      <div class="kpi-card"><div class="kpi-label">本月复评</div><div class="kpi-val">126</div><div class="kpi-delta mut">预警触发自动重评 41</div></div>
      <div class="kpi-card"><div class="kpi-label">额度使用效率</div><div class="kpi-val">76%</div><div class="kpi-delta up">▲ 环比 +4pct</div></div>
    </div>
    <el-card>
      <el-tabs v-model="tab">
        <!-- 评级记录 -->
        <el-tab-pane label="📊 评级记录" name="ratings">
          <el-table :data="ratings" size="small" height="430">
            <el-table-column label="企业" min-width="200" show-overflow-tooltip><template #default="{ row }"><span class="link-text" @click="coByName(row.co)">{{ row.co }}</span></template></el-table-column>
            <el-table-column prop="score" label="综合评分" width="90" />
            <el-table-column label="评级" width="70"><template #default="{ row }"><span class="grade-badge" :class="gradeClass(row.grade)">{{ row.grade }}</span></template></el-table-column>
            <el-table-column prop="model" label="模型" width="150"><template #default="{ row }"><span class="mono mut">{{ row.model }}</span></template></el-table-column>
            <el-table-column prop="re" label="最近复评" width="100" />
            <el-table-column prop="basis" label="评分依据" min-width="240" show-overflow-tooltip />
            <el-table-column label="操作" width="90" fixed="right"><template #default="{ row, $index }"><el-link type="primary" @click="reEval($index)">发起复评</el-link></template></el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 分级标准 -->
        <el-tab-pane label="🎚️ 分级标准" name="grades">
          <div class="grade-scale" style="margin-bottom:14px">
            <div class="gs" style="background:#1e8e3e"><b>AA</b>90–100 极低</div>
            <div class="gs" style="background:#2e9e5b"><b>A</b>80–89 低</div>
            <div class="gs" style="background:#d97706"><b>B+</b>70–79 较低</div>
            <div class="gs" style="background:#2e7dd1"><b>B</b>60–69 适中</div>
            <div class="gs" style="background:#c98a2e"><b>B-</b>50–59 较高</div>
            <div class="gs" style="background:#c63b22"><b>C</b>40–49 高</div>
            <div class="gs" style="background:#9a3412"><b>D</b>0–40 极高</div>
            <div class="gs" style="background:#5b6b84"><b>NR</b>重大风险</div>
          </div>
          <el-table :data="gradeDetail" size="small">
            <el-table-column prop="g" label="等级" width="90" />
            <el-table-column prop="def" label="违约特征" min-width="260" />
            <el-table-column prop="advice" label="建议动作" min-width="220" />
          </el-table>
          <div style="text-align:right;margin-top:10px"><el-button size="small" plain @click="gradeEditOpen = true">编辑等级区间</el-button></div>
        </el-tab-pane>

        <!-- 行业定制模型 -->
        <el-tab-pane label="🏭 行业定制模型" name="models">
          <el-table :data="IND_MODELS" size="small" height="300">
            <el-table-column prop="ind" label="行业" min-width="180" />
            <el-table-column prop="dims" label="定制维度" min-width="280" />
            <el-table-column label="版本" width="90"><template #default="{ row }"><span class="mono">{{ row.ver }}</span></template></el-table-column>
            <el-table-column label="状态" width="90"><template #default="{ row }"><el-tag :type="row.gray === '已发布' ? 'success' : 'warning'" size="small">{{ row.gray }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="130" fixed="right">
              <template #default="{ row }">
                <div class="gap-actions">
                  <el-link type="primary" @click="modelVer(row)">版本</el-link>
                  <el-link v-if="row.gray !== '已发布'" type="warning" @click="promote(row)">转正发布</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 授信策略 -->
        <el-tab-pane label="🧾 授信策略" name="policies">
          <el-table :data="CREDIT_POLICIES" size="small" height="430">
            <el-table-column label="评级区间" width="110"><template #default="{ row }"><span class="grade-badge" :class="gradeClass(row.grade.split(' ')[0].replace('-', 'm').replace('+', 'p'))">{{ row.grade }}</span></template></el-table-column>
            <el-table-column prop="settle" label="结算方式" min-width="160" />
            <el-table-column prop="quota" label="额度策略" min-width="200" />
            <el-table-column prop="guar" label="担保要求" min-width="180" />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 复评 -->
    <el-dialog v-model="reOpen" :title="'发起复评 · ' + (cur?.co || '')" width="520px">
      <div v-if="reLoading" style="text-align:center;padding:30px;color:#7a8aa5"><el-icon class="is-loading" :size="22"><Loading /></el-icon><div style="margin-top:8px">模型重算中…</div></div>
      <div v-else class="score-result ok">
        <span class="big" style="font-size:24px">{{ cur?.score }}</span>
        <div><b>{{ cur?.grade }} 维持</b><div class="mut" style="font-size:12px">复评完成 · 结果已回写评级记录并留痕</div></div>
      </div>
    </el-dialog>

    <!-- 额度测算 -->
    <el-dialog v-model="quotaOpen" title="额度测算 · Muster 示例" width="600px" @opened="runQuota">
      <div v-if="quotaLoading" style="text-align:center;padding:36px;color:#7a8aa5"><el-icon class="is-loading" :size="22"><Loading /></el-icon><div style="margin-top:8px">正在调用额度模型…</div></div>
      <div v-else>
        <div class="score-result"><span class="big">120–180 万</span><div><b style="color:#0f3468">建议赊销额度区间（€）</b><div class="mut" style="font-size:12px">B+ / 72 · 置信度 82% · 含 20% 安全边际</div></div></div>
        <div style="font-size:12.5px;line-height:2;margin-top:12px">
          <b style="color:#0f3468">测算依据：</b>偿债能力因子行业分位 72–78% · 付款表现 18/100（优）· 交易稳定性低 · 国别 AAA · 行业系数装备制造
          <span class="mut">· 输出留痕可审计（ovs-quota-2.1）</span>
        </div>
      </div>
    </el-dialog>

    <!-- 等级区间编辑 -->
    <el-dialog v-model="gradeEditOpen" title="编辑评级等级区间" width="480px">
      <el-form label-width="90px" size="default">
        <el-form-item v-for="g in ['AA 下限', 'A 下限', 'B+ 下限', 'B 下限', 'B- 下限', 'C 下限']" :key="g" :label="g"><el-input style="width:120px" /></el-form-item>
      </el-form>
      <template #footer><el-button type="warning" @click="gradeEditOpen = false; $message.success('等级区间已保存 · 次日 00:00 生效 · 历史评级不受影响')">保存</el-button><el-button @click="gradeEditOpen = false">取消</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { COMPANIES, RATINGS_INIT, CREDIT_POLICIES, IND_MODELS, gradeClass } from '../data/mock'

const tab = ref('ratings')
const ratings = ref(RATINGS_INIT.map(r => ({ ...r })))
const gradeDetail = [
  { g: 'AA / A', def: '违约概率极低/低，财务与治理双优', advice: '账期 60–90 天 · 满额度 · 免担保' },
  { g: 'B+ / B', def: '违约概率较低/适中，个别维度中游', advice: '账期 30–60 天 · 标准额度 · 视情况担保' },
  { g: 'B- / C', def: '违约概率较高/高，偿债或事件风险', advice: '账期 ≤30 天 / 现款 · 额度下调 · 强担保' },
  { g: 'D / NR', def: '违约概率极高或重大风险事件', advice: '停止新增敞口 · 压降存量 · 列入黑/灰名单' }
]
const coByName = (n) => { const c = COMPANIES.find(x => x.name === n); if (c) window.location.hash = '#/product/company/' + c.id }
const reOpen = ref(false); const reLoading = ref(true); const cur = ref(null)
function reEval(i) {
  const r = ratings.value[i]; cur.value = r; reOpen.value = true; reLoading.value = true
  setTimeout(() => {
    r.score = Math.max(20, Math.min(95, r.score + Math.floor(Math.random() * 7) - 3))
    r.re = '2026-12-21'; reLoading.value = false
    ElMessage.success(`${r.co} 复评完成：${r.score} / ${r.grade} · 结果已回写`)
  }, 1200)
}
const quotaOpen = ref(false); const quotaLoading = ref(true)
function runQuota() { quotaLoading.value = true; setTimeout(() => (quotaLoading.value = false), 900) }
const gradeEditOpen = ref(false)
function modelVer(row) { ElMessage.success(`${row.ind} 模型版本管理：${row.ver} · 支持灰度发布与回滚`) }
function promote(row) { row.gray = '已发布'; ElMessage.success(`${row.ind} 模型 ${row.ver} 已转正发布`) }
</script>
