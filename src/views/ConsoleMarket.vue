<template>
  <div>
    <div class="page-head">
      <div class="page-title">市场管理</div>
      <div class="head-right search-bar">
        <el-input v-model="kw" placeholder="搜索伙伴/线索" clearable style="width:180px" />
        <el-button type="primary" :icon="Search">搜索</el-button>
        <el-button type="warning" @click="addOpen = true">＋ 新增伙伴 / 线索</el-button>
      </div>
    </div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">渠道伙伴</div><div class="kpi-val">{{ partners.length }}</div><div class="kpi-delta mut">代理商 9 · 服务商 11 · 经销商 3</div></div>
      <div class="kpi-card"><div class="kpi-label">线索池</div><div class="kpi-val">{{ leads.length }}</div><div class="kpi-delta up">本月新增 96</div></div>
      <div class="kpi-card"><div class="kpi-label">本季活动</div><div class="kpi-val">6 场</div><div class="kpi-delta mut">峰会 2 · 沙龙 2 · 直播 2</div></div>
      <div class="kpi-card"><div class="kpi-label">投放 CPL</div><div class="kpi-val">¥1,840</div><div class="kpi-delta up">▼ 环比 -9%</div></div>
    </div>
    <el-row :gutter="14" style="margin-bottom:14px">
      <el-col :md="14">
        <el-card header="渠道与伙伴管理（分级 · 返佣 · 报备查重 · 可新增/删除）">
          <el-table :data="filteredPartners" size="small" height="300">
            <el-table-column prop="name" label="伙伴" min-width="170" show-overflow-tooltip />
            <el-table-column label="级别" width="80"><template #default="{ row }"><el-tag :type="row.lvl === '金牌' ? 'success' : 'primary'" size="small">{{ row.lvl }}</el-tag></template></el-table-column>
            <el-table-column prop="rate" label="返佣" width="70" /><el-table-column prop="n" label="本年出单" width="90" />
            <el-table-column prop="st" label="结算" min-width="150" />
            <el-table-column label="操作" width="140" fixed="right">
              <template #default="{ row, $index }">
                <div class="gap-actions">
                  <el-link v-if="row.st.includes('待结')" type="warning" @click="settle($index)">生成结算单</el-link>
                  <el-link type="danger" @click="delPartner($index)">删除</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :md="10">
        <el-card header="线索池（评分排序 · 可分配/认领 · 可删除）">
          <el-table :data="filteredLeads" size="small" height="300">
            <el-table-column prop="co" label="线索" min-width="180" show-overflow-tooltip />
            <el-table-column prop="src" label="来源" width="100" />
            <el-table-column label="评分" width="70"><template #default="{ row }"><b :style="{ color: row.score >= 80 ? '#1e8e3e' : row.score >= 70 ? '#b45309' : '#5b6b84' }">{{ row.score }}</b></template></el-table-column>
            <el-table-column label="归属" width="90"><template #default="{ row }"><span v-if="row.owner === '—'" class="mut">公海池</span><template v-else>{{ row.owner }}</template></template></el-table-column>
            <el-table-column label="操作" width="110" fixed="right">
              <template #default="{ row, $index }">
                <div class="gap-actions">
                  <el-link v-if="row.owner === '—'" type="primary" @click="assign($index)">分配</el-link>
                  <el-link type="danger" @click="delLead($index)">删除</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
    <el-card header="市场活动与投放">
      <el-table :data="activities" size="small">
        <el-table-column prop="n" label="活动" min-width="200" /><el-table-column prop="ty" label="类型" width="70" />
        <el-table-column prop="d" label="效果" min-width="180" />
        <el-table-column label="操作" width="110"><template #default="{ row }"><el-link type="primary" @click="$message.success(row.act)">{{ row.btn }}</el-link></template></el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="addOpen" title="新增渠道伙伴 / 线索" width="500px">
      <el-form label-width="100px">
        <el-form-item label="类型"><el-radio-group v-model="addType"><el-radio-button label="伙伴" /><el-radio-button label="线索" /></el-radio-group></el-form-item>
        <el-form-item label="名称"><el-input v-model="addForm.name" placeholder="伙伴名称或线索企业" /></el-form-item>
        <template v-if="addType === '伙伴'">
          <el-form-item label="级别"><el-select v-model="addForm.lvl" style="width:100%"><el-option value="金牌" /><el-option value="银牌" /><el-option value="铜牌" /></el-select></el-form-item>
          <el-form-item label="返佣比例"><el-input v-model="addForm.rate" placeholder="如：18%" /></el-form-item>
        </template>
        <template v-else>
          <el-form-item label="来源"><el-select v-model="addForm.src" style="width:100%"><el-option value="官网留资" /><el-option value="会展 / 沙龙" /><el-option value="渠道推荐" /><el-option value="招投标平台" /><el-option value="电话" /></el-select></el-form-item>
        </template>
      </el-form>
      <template #footer><el-button type="warning" @click="add">提交</el-button><el-button @click="addOpen = false">取消</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { PARTNERS_INIT, LEADS_INIT } from '../data/mock'
import { useRoleStore } from '../stores/role'

const role = useRoleStore()
const kw = ref('')
const partners = ref(PARTNERS_INIT.map(p => ({ ...p })))
const leads = ref(LEADS_INIT.map(l => ({ ...l })))
const filteredPartners = computed(() => partners.value.filter(p => !kw.value || p.name.toLowerCase().includes(kw.value.toLowerCase())))
const filteredLeads = computed(() => leads.value.filter(l => !kw.value || l.co.toLowerCase().includes(kw.value.toLowerCase())))
function settle(i) { partners.value[i].st = '已生成待打款'; ElMessage.success('结算单已生成 · 财务复核后打款') }
function delPartner(i) {
  ElMessageBox.confirm(`确认删除伙伴「${partners.value[i].name}」？合作历史将归档。`, '删除确认', { type: 'warning' })
    .then(() => { ElMessage.success('伙伴已删除并归档'); partners.value.splice(i, 1) })
    .catch(() => {})
}
function assign(i) { leads.value[i].owner = role.info.un + '（当前视角）'; ElMessage.success('线索已分配 · 跨区撞单已查重') }
function delLead(i) {
  ElMessageBox.confirm(`确认删除线索「${leads.value[i].co}」？`, '删除确认', { type: 'warning' })
    .then(() => { ElMessage.success('线索已删除'); leads.value.splice(i, 1) })
    .catch(() => {})
}
const activities = [
  { n: '出海合规风控研讨（慕尼黑）', ty: '线下', d: '报名 186 · 9 商机 · ¥38万/商机', btn: '导出名单', act: '活动名单 186 条已导出 · 待销售跟进' },
  { n: '《海外征信白皮书》发布', ty: '内容', d: '下载 8,400 · 线索转化 6.2%', btn: '分配线索', act: '线索 312 条已移交市场部' },
  { n: 'MCP 内测招募', ty: '定向', d: '报名 28 家 · 12 家接入', btn: '收尾评审', act: '12 家接入 · 4 家转正评审中' },
  { n: 'SEM/信息流（Q4）', ty: '投放', d: '点击 4.2万 · CPL ¥1,840 · UTM 全埋点', btn: '复盘', act: 'Q4 投放复盘已生成：CPL 环比 -9%' }
]
const addOpen = ref(false); const addType = ref('伙伴')
const addForm = reactive({ name: '', lvl: '银牌', rate: '', src: '官网留资' })
function add() {
  if (!addForm.name) { ElMessage.warning('请填写名称'); return }
  if (addType.value === '伙伴') {
    partners.value.push({ name: addForm.name, lvl: addForm.lvl, rate: addForm.rate || '15%', n: 0, st: '待启动' })
    ElMessage.success('渠道伙伴已创建 · 伙伴门户账号已发送')
  } else {
    leads.value.push({ co: addForm.name, src: addForm.src, score: 60, owner: '—' })
    ElMessage.success('线索已入池 · 已去重合并 · 待分配')
  }
  addOpen.value = false
}
</script>
