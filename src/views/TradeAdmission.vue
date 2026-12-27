<template>
  <div>
    <div class="page-head">
      <div class="page-title">交易准入</div>
    </div>
    <el-card>
      <el-tabs v-model="tab">
        <!-- 准入申请单 -->
        <el-tab-pane label="📋 准入申请单" name="adm">
          <div style="display:flex;justify-content:flex-end;margin-bottom:8px"><el-button type="primary" size="small" @click="newOpen = true">＋ 发起准入申请</el-button></div>
          <el-table :data="adms" size="small" height="430">
            <el-table-column label="申请单号" width="150"><template #default="{ row }"><span class="link-text mono" @click="admDetail(row)">{{ row.no }}</span></template></el-table-column>
            <el-table-column prop="co" label="企业" min-width="170" show-overflow-tooltip />
            <el-table-column prop="type" label="类型" width="110" />
            <el-table-column label="核验" width="130"><template #default="{ row }"><span class="mut">{{ row.chk }}</span></template></el-table-column>
            <el-table-column label="评分" width="80"><template #default="{ row }"><b>{{ row.score }}</b></template></el-table-column>
            <el-table-column label="三态输出" width="90"><template #default="{ row }"><el-tag :type="stType(row.st)" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column prop="note" label="状态说明" min-width="180" show-overflow-tooltip />
            <el-table-column label="操作" width="140" fixed="right">
              <template #default="{ row }">
                <div class="gap-actions">
                  <template v-if="row.st === '复核'">
                    <el-link type="success" @click="decide(row, '准入')">通过</el-link>
                    <el-link type="danger" @click="decide(row, '拒绝')">拒绝</el-link>
                  </template>
                  <el-link type="primary" @click="admDetail(row)">详情</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 现场核验单 -->
        <el-tab-pane label="📍 现场核验单" name="field">
          <el-table :data="FIELD_CHECKS" size="small" height="430">
            <el-table-column prop="no" label="核验单号" width="140" />
            <el-table-column prop="co" label="企业" min-width="170" show-overflow-tooltip />
            <el-table-column prop="surveyor" label="调研员" width="140" />
            <el-table-column label="GPS 比对" width="160"><template #default="{ row }"><el-tag :type="row.gps.includes('通过') ? 'success' : 'warning'" size="small" effect="plain">{{ row.gps }}</el-tag></template></el-table-column>
            <el-table-column prop="img" label="影像取证" min-width="180" show-overflow-tooltip />
            <el-table-column label="状态" min-width="180"><template #default="{ row }"><el-tag :type="row.st.startsWith('已完成') ? 'success' : 'warning'" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="110" fixed="right"><template #default="{ row }"><el-link type="primary" @click="fieldDetail(row)">取证报告</el-link></template></el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 围标串标排查 -->
        <el-tab-pane label="🏗️ 围标串标排查" name="bid">
          <el-table :data="BID_CHECKS" size="small" height="430">
            <el-table-column prop="proj" label="招标项目" min-width="200" show-overflow-tooltip />
            <el-table-column prop="n" label="投标家数" width="90" />
            <el-table-column prop="hit" label="六维穿透结果" min-width="240" />
            <el-table-column label="状态" width="110"><template #default="{ row }"><el-tag :type="row.st === '已预警' ? 'danger' : 'success'" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="100" fixed="right"><template #default="{ row }"><el-link type="primary" @click="bidDetail(row)">六维明细</el-link></template></el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 准入核验详情 -->
    <el-dialog v-model="admOpen" :title="'准入核验详情 · ' + (cur?.co || '')" width="680px" top="6vh">
      <template v-if="cur">
        <div style="display:flex;gap:10px;align-items:center;margin-bottom:12px">
          <el-tag :type="stType(cur.st)">{{ cur.st }}</el-tag><b style="color:#0f3468">{{ cur.no }}</b>
          <span class="mut" style="font-size:12px">{{ cur.type }} · 准入模型 ovs-admit-1.8</span>
        </div>
        <el-table :data="checks" size="small">
          <el-table-column prop="k" label="核验项" width="160" />
          <el-table-column prop="src" label="数据源" width="160" />
          <el-table-column label="结果"><template #default="{ row }"><el-tag :type="row.ok ? 'success' : 'warning'" size="small">{{ row.v }}</el-tag></template></el-table-column>
        </el-table>
        <div class="score-result" style="margin-top:14px">
          <span class="big" style="font-size:24px">{{ cur.score }}</span>
          <div><b style="color:#0f3468">准入模型评分</b><div class="mut" style="font-size:12px">≥70 准入 / 50–70 复核 / &lt;50 拒绝 · 置信度 0.91</div></div>
        </div>
        <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
          <el-button type="primary" size="small" @click="triggerReport('standard')">触发综合信用报告（1–3 工作日）</el-button>
          <el-button size="small" @click="triggerReport('premium')">触发调查报告（4–7 工作日）</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 现场核验取证报告 -->
    <el-dialog v-model="fieldOpen" :title="'实地核验取证报告 · ' + (cur?.co || '')" width="560px">
      <el-timeline v-if="cur">
        <el-timeline-item timestamp="预约与排产">{{ cur.surveyor }} 接单 · 预约企业窗口期确认</el-timeline-item>
        <el-timeline-item timestamp="GPS 定位比对">实地打卡坐标与注册地比对：{{ cur.gps }}</el-timeline-item>
        <el-timeline-item timestamp="影像采集">{{ cur.img }}（带时间与坐标水印 · 原件归档可回放）</el-timeline-item>
        <el-timeline-item timestamp="取证信息">访谈记录 2 份 · 水电表读数 · 员工在岗抽查（在岗率 {{ cur.staff }}）</el-timeline-item>
        <el-timeline-item :type="cur.st.startsWith('已完成') ? 'success' : 'warning'" :timestamp="cur.st">专防：包装企业 / 借用经营地 / 未正常开工</el-timeline-item>
      </el-timeline>
    </el-dialog>

    <!-- 围标串标六维明细 -->
    <el-dialog v-model="bidOpen" :title="'围标串标六维穿透明细 · ' + (cur?.proj || '')" width="520px">
      <el-table :data="bidDims" size="small">
        <el-table-column prop="d" label="维度" /><el-table-column label="命中情况" width="110"><template #default="{ row }"><el-tag :type="row.hit ? 'danger' : 'success'" size="small">{{ row.hit ? '命中' : '未命中' }}</el-tag></template></el-table-column>
      </el-table>
      <el-alert type="info" :closable="false" style="margin-top:12px">判定规则：六维共同命中 ≥2 维即预警。{{ cur?.st === '已预警' ? '本项目命中 2 维 → 已预警并通知招标方。' : '未达到预警线。' }}</el-alert>
    </el-dialog>

    <!-- 发起准入申请 -->
    <el-dialog v-model="newOpen" title="发起准入申请（自动核验 + 模型评分）" width="500px">
      <el-form label-width="90px">
        <el-form-item label="申请企业"><el-select v-model="newForm.co" style="width:100%" filterable><el-option v-for="c in COMPANIES" :key="c.id" :label="c.name" :value="c.name" /></el-select></el-form-item>
        <el-form-item label="交易类型"><el-select v-model="newForm.type" style="width:100%"><el-option value="核心供应商" /><el-option value="一般客商" /><el-option value="大额授信" /></el-select></el-form-item>
        <el-form-item label="用途限定"><el-select style="width:100%"><el-option value="供应商准入" /><el-option value="授信审批" /><el-option value="合规尽调 / KYB" /></el-select></el-form-item>
      </el-form>
      <template #footer><el-button type="warning" @click="submitAdm">提交申请</el-button><el-button @click="newOpen = false">取消</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { COMPANIES, ADM_INIT, FIELD_CHECKS, BID_CHECKS } from '../data/mock'
import { useRoleStore } from '../stores/role'

const role = useRoleStore()
const tab = ref('adm')
const adms = ref(ADM_INIT.map(a => ({ ...a })))
let admSeq = 8
function stType(s) { return s === '准入' ? 'success' : s === '拒绝' ? 'danger' : s.startsWith('⟳') ? 'info' : 'warning' }
const admOpen = ref(false); const cur = ref(null)
const checks = computed(() => {
  const okAll = cur.value?.score >= 70
  return [
    { k: '营业执照真伪', src: 'S1/S2 官方登记簿', ok: true, v: '通过 · 与登记信息一致' },
    { k: '经营异常名录', src: 'S2 全球登记数据', ok: true, v: '未列入' },
    { k: '失信被执行人', src: 'S3 司法数据', ok: true, v: '无记录' },
    { k: '制裁名单（10+ 组织）', src: 'S3 管控名单', ok: okAll, v: okAll ? '未命中' : '关联命中 / 联动拦截' }
  ]
})
function admDetail(a) { cur.value = a; admOpen.value = true }
function decide(a, v) { a.st = v; a.note = v === '准入' ? `已由 ${role.info.un} 复核通过 · 建议账期 30 天` : `已由 ${role.info.un} 复核拒绝 · 决策留痕`; admOpen.value = false; ElMessage.success(`${a.no} 已判定为「${v}」· 决策留痕`) }
function triggerReport(t) { admOpen.value = false; ElMessage.success(t === 'standard' ? '综合信用报告订单已创建（1–3 工作日）' : '调查报告订单已创建（4–7 工作日 · 人工尽调+分析师终审）') }

const fieldOpen = ref(false)
function fieldDetail(row) { cur.value = row; fieldOpen.value = true }

const bidOpen = ref(false)
const bidDims = computed(() => {
  const names = ['股权链', '董监高链', '担保链', '供应关系', '历史投标聚集', '注册地址聚集']
  return names.map((d, i) => ({ d, hit: !!cur.value?.dims?.[i] }))
})
function bidDetail(row) { cur.value = row; bidOpen.value = true }

const newOpen = ref(false)
const newForm = reactive({ co: 'Everest Trading FZE', type: '核心供应商' })
function submitAdm() {
  const no = `ADM-20261221-0${admSeq++}`
  const a = { no, co: newForm.co, type: newForm.type, chk: '核验中…', score: '—', st: '⟳ 核验中', note: '自动核验进行中（约 30 秒）' }
  adms.value.unshift(a)
  newOpen.value = false
  ElMessage.success(`准入申请 ${no} 已提交 · 自动核验与模型评分运行中`)
  setTimeout(() => {
    Object.assign(a, { chk: '4 项通过', score: 76, st: '准入', note: '建议账期 30 天 · 可触发综合信用报告' })
    ElMessage.success(`${no} 核验完成：4 项通过 · 准入模型评分 76 → 准入`)
  }, 2500)
}
</script>
