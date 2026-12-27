<template>
  <div>
    <div class="page-head">
      <div class="page-title">交易对象</div>
      <div class="head-right search-bar">
        <el-input v-model="kw" placeholder="搜索企业" clearable style="width:180px" />
        <el-button type="primary" :icon="Search">搜索</el-button>
      </div>
    </div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">客商（销售侧）</div><div class="kpi-val">1,204</div><div class="kpi-delta mut">回款风险监控</div></div>
      <div class="kpi-card"><div class="kpi-label">供应商（交付侧）</div><div class="kpi-val">486</div><div class="kpi-delta mut">交付与合规风险</div></div>
      <div class="kpi-card"><div class="kpi-label">竞争对手</div><div class="kpi-val">152</div><div class="kpi-delta mut">商业情报</div></div>
      <div class="kpi-card"><div class="kpi-label">黑名单</div><div class="kpi-val">{{ lists.filter(l => l.type === '黑名单').length }}</div><div class="kpi-delta warn">灰名单观察 {{ lists.filter(l => l.type === '灰名单').length }}</div></div>
    </div>
    <el-card>
      <el-tabs v-model="tab">
        <!-- 客商 / 供应商档案 -->
        <el-tab-pane label="🤝 客商 / 供应商档案" name="profiles">
          <el-table :data="filteredCos" size="small" height="400">
            <el-table-column label="企业" min-width="210" show-overflow-tooltip><template #default="{ row }"><span class="link-text" @click="$router.push('/product/company/' + row.id)">{{ row.name }}</span></template></el-table-column>
            <el-table-column label="国家" width="90"><template #default="{ row }">{{ row.flag }} {{ row.country }}</template></el-table-column>
            <el-table-column label="角色" width="90"><template #default="{ row }"><el-tag size="small" :type="row.role === '客商' ? 'primary' : 'warning'">{{ row.role }}</el-tag></template></el-table-column>
            <el-table-column label="分级" width="80"><template #default="{ row }"><el-tag size="small" :type="lvType(row.lv)">{{ row.lv }}</el-tag></template></el-table-column>
            <el-table-column prop="indTag" label="行业标签" width="110" />
            <el-table-column label="评级" width="70"><template #default="{ row }"><span class="grade-badge" :class="gradeClass(row.grade)">{{ row.grade }}</span></template></el-table-column>
            <el-table-column prop="coop" label="合作状态" width="120" />
            <el-table-column label="操作" width="110" fixed="right">
              <template #default="{ row }">
                <el-link type="primary" @click="$router.push('/product/company/' + row.id)">画像</el-link>
                <el-link type="primary" style="margin-left:10px" @click="pierce(row)">穿透</el-link>
              </template>
            </el-table-column>
          </el-table>
          <el-card style="margin-top:14px" shadow="never">
            <template #header>关联关系与股权穿透（Muster 示例）</template>
            <div style="font-size:12.5px;line-height:2.5">
              <div><span class="mut">持股 100% ↓</span> <el-tag>Muster Holding AG · 荷兰控股平台</el-tag></div>
              <div style="margin-left:32px"><el-tag type="info">Muster Maschinenbau GmbH · 当前主体 · 客商</el-tag></div>
              <div style="margin-left:64px"><span class="mut">├─ 100%</span> <el-tag>Muster Asia Ltd</el-tag></div>
              <div style="margin-left:64px"><span class="mut">└─ 60%</span> <el-tag>Muster Trading GmbH</el-tag> <el-tag type="warning" size="small">⚠ 制裁关联方路径</el-tag></div>
            </div>
          </el-card>
        </el-tab-pane>

        <!-- 黑白灰名单管理（可闭环） -->
        <el-tab-pane label="⛔ 黑白灰名单管理" name="lists">
          <div style="display:flex;justify-content:flex-end;margin-bottom:8px"><el-button type="primary" size="small" @click="addOpen = true">＋ 新增名单</el-button></div>
          <el-table :data="lists" size="small" height="430">
            <el-table-column prop="co" label="企业" min-width="190" show-overflow-tooltip />
            <el-table-column label="类型" width="90"><template #default="{ row }"><el-tag :type="row.type === '黑名单' ? 'danger' : row.type === '灰名单' ? 'warning' : 'success'" size="small">{{ row.type }}</el-tag></template></el-table-column>
            <el-table-column prop="why" label="原因" min-width="200" show-overflow-tooltip />
            <el-table-column prop="date" label="生效" width="100" />
            <el-table-column label="状态" min-width="150"><template #default="{ row }"><el-tag :type="row.st.startsWith('生效中') ? 'danger' : 'success'" size="small" effect="plain">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="110" fixed="right">
              <template #default="{ row }">
                <el-link type="primary" @click="listDetail(row)">{{ row.type === '黑名单' ? '解除申请' : row.type === '灰名单' ? '复评' : '权益' }}</el-link>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 穿透详情 -->
    <el-dialog v-model="pierceOpen" :title="'股权穿透 / 集团识别 · ' + (cur?.co || '')" width="560px">
      <div style="font-size:12.5px;line-height:2.1;color:#5b6b84" v-html="cur?.d"></div>
      <el-alert type="info" :closable="false" style="margin-top:10px">证据来源：S2 全球股权库 · 穿透可达 15 层 · 逐层相乘加总 · ≥25% 披露</el-alert>
    </el-dialog>

    <!-- 名单明细 + 闭环 -->
    <el-dialog v-model="listOpen" :title="'名单明细 · ' + (cur?.co || '')" width="560px">
      <el-descriptions :column="1" border size="small" v-if="cur">
        <el-descriptions-item label="名单类型"><el-tag :type="cur.type === '黑名单' ? 'danger' : cur.type === '灰名单' ? 'warning' : 'success'" size="small">{{ cur.type }}</el-tag></el-descriptions-item>
        <el-descriptions-item label="列入原因">{{ cur.why }}</el-descriptions-item>
        <el-descriptions-item label="生效日期"><span class="mono">{{ cur.date }}</span></el-descriptions-item>
        <el-descriptions-item label="当前状态">{{ cur.st }}</el-descriptions-item>
        <el-descriptions-item label="留痕">列入审批（双人复核）· 变更记录 3 条 · 全程可审计</el-descriptions-item>
      </el-descriptions>
      <!-- 黑名单：解除申请闭环 -->
      <template v-if="cur?.type === '黑名单'">
        <el-alert type="warning" :closable="false" style="margin-top:12px">黑名单解除需合规复核 + 双人审批，通过后自动解除并同步准入拦截规则。</el-alert>
        <div style="text-align:right;margin-top:12px" v-if="cur.st.startsWith('生效中')">
          <el-button type="primary" @click="applyRelief">提交解除申请</el-button>
        </div>
        <div v-else class="score-result ok"><div><b>解除申请已通过（合规-陈工 复核 · 管理员批准）</b><div class="mut" style="font-size:12px">名单已解除 · 准入拦截规则已同步更新</div></div></div>
      </template>
      <!-- 灰名单：复评闭环 -->
      <template v-else-if="cur?.type === '灰名单'">
        <el-alert type="info" :closable="false" style="margin-top:12px">灰名单季度复评：复评通过自动移出并恢复准入，继续观察则维持限制。</el-alert>
        <div style="text-align:right;margin-top:12px" v-if="cur.st.startsWith('生效中')">
          <el-button type="warning" @click="review('pass')">复评通过 · 移出名单</el-button>
          <el-button @click="review('keep')">继续观察</el-button>
        </div>
        <div v-else class="score-result ok"><div><b>复评结论：{{ cur.st }}</b><div class="mut" style="font-size:12px">留痕：复评人 {{ roleInfo.un }} · 2026-12-21</div></div></div>
      </template>
      <!-- 白名单权益 -->
      <template v-else>
        <el-alert type="success" :closable="false" style="margin-top:12px">白名单权益：免现场核验 · 报告 5 折 · 绿色通道（T+1 出件）· 年度复评维持资格。</el-alert>
      </template>
    </el-dialog>

    <!-- 新增名单 -->
    <el-dialog v-model="addOpen" title="新增名单（双人复核后生效）" width="500px">
      <el-form label-width="90px">
        <el-form-item label="企业名称"><el-input v-model="addForm.co" /></el-form-item>
        <el-form-item label="名单类型"><el-select v-model="addForm.type" style="width:100%"><el-option value="黑名单" /><el-option value="灰名单" /><el-option value="白名单" /></el-select></el-form-item>
        <el-form-item label="原因"><el-input v-model="addForm.why" /></el-form-item>
      </el-form>
      <template #footer><el-button type="warning" @click="submitAdd">提交</el-button><el-button @click="addOpen = false">取消</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { COMPANIES, PIERCE, LISTS_INIT, gradeClass } from '../data/mock'
import { useRoleStore } from '../stores/role'

const role = useRoleStore()
const roleInfo = computed(() => role.info)
const tab = ref('profiles')
const kw = ref('')
const ROLES_MAP = { C1: ['客商', '战略', '装备制造', '合作中'], C5: ['供应商', '战略', '电子元器件', '合作中'], C6: ['客商', '核心', '大宗贸易', '合作中'], C2: ['供应商', '核心', '物流', '合作中'], C4: ['客商', '一般', '大宗贸易', '压缩敞口'], C8: ['客商', '一般', '矿产', '已停止'] }
const profileCos = COMPANIES.map(c => ({ ...c, role: ROLES_MAP[c.id]?.[0], lv: ROLES_MAP[c.id]?.[1], indTag: ROLES_MAP[c.id]?.[2], coop: ROLES_MAP[c.id]?.[3] }))
const filteredCos = computed(() => profileCos.filter(c => !kw.value || c.name.toLowerCase().includes(kw.value.toLowerCase())))
function lvType(l) { return { 战略: 'success', 核心: 'warning', 一般: 'info' }[l] || 'info' }

const pierceOpen = ref(false); const cur = ref(null)
function pierce(row) {
  const p = PIERCE.find(x => x[0] === row.name)
  cur.value = { co: row.name, d: p ? p[1] : '穿透 4 层：控股平台 → 主体 → 子公司 · UBO 穿透至自然人' }
  pierceOpen.value = true
}

const lists = ref(LISTS_INIT.map(l => ({ ...l })))
const listOpen = ref(false)
function listDetail(l) { cur.value = l; listOpen.value = true }
function applyRelief() { cur.value.st = '解除已通过 · 待同步'; listOpen.value = false; ElMessage.success('解除申请已提交并通过（合规复核 + 双人审批）· 名单已解除') }
function review(v) {
  if (v === 'pass') { cur.value.st = '复评通过 · 已移出'; ElMessage.success('复评通过 · 已移出灰名单 · 准入恢复') }
  else { cur.value.st = '复评结论：继续观察'; ElMessage.info('复评结论：继续观察 · 季度复评') }
  listOpen.value = false
}
const addOpen = ref(false)
const addForm = reactive({ co: '', type: '黑名单', why: '' })
function submitAdd() {
  if (!addForm.co || !addForm.why) { ElMessage.warning('请填写企业名称与原因'); return }
  lists.value.unshift({ ...addForm, date: '2026-12-21', st: '生效中 · 双人复核通过' })
  addOpen.value = false
  ElMessage.success('名单已提交生效 · 全程留痕')
}
</script>
