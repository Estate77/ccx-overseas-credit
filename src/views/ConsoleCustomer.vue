<template>
  <div>
    <div class="page-head">
      <div class="page-title">客户管理</div>
      <div class="head-right search-bar">
        <el-input v-model="kw" placeholder="搜索客户" clearable style="width:180px" />
        <el-button type="primary" :icon="Search">搜索</el-button>
        <el-button type="warning" @click="addOpen = true">＋ 新增客户</el-button>
      </div>
    </div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">合作客户</div><div class="kpi-val">{{ custs.length }}+</div><div class="kpi-delta up">本年新签 87</div></div>
      <div class="kpi-card"><div class="kpi-label">续约预警</div><div class="kpi-val" style="color:#b45309">5</div><div class="kpi-delta warn">90 天内到期</div></div>
      <div class="kpi-card"><div class="kpi-label">客户满意度</div><div class="kpi-val">97%</div><div class="kpi-delta up">年度回访样本</div></div>
      <div class="kpi-card"><div class="kpi-label">平均健康分</div><div class="kpi-val">82</div><div class="kpi-delta mut">活跃×用量×付费×投诉</div></div>
    </div>
    <el-card header="客户档案与分级（唯一客户 ID 主数据 · 行级权限按归属隔离）" style="margin-bottom:14px">
      <el-table :data="filtered" size="small" height="360">
        <el-table-column label="客户（ID）" min-width="180" show-overflow-tooltip><template #default="{ row }"><span class="link-text" @click="c360(row)">{{ row.name }}（{{ row.id }}）</span></template></el-table-column>
        <el-table-column prop="ind" label="行业归属" width="100" />
        <el-table-column label="分级" width="100"><template #default="{ row }"><el-tag size="small" :type="row.cls.startsWith('A') ? 'success' : row.cls.startsWith('B') ? 'warning' : 'primary'">{{ row.cls }}</el-tag></template></el-table-column>
        <el-table-column prop="sales" label="归属销售" width="120" />
        <el-table-column prop="trend" label="调用趋势" width="90" />
        <el-table-column label="健康分" width="80"><template #default="{ row }"><b :style="{ color: row.health >= 80 ? '#1e8e3e' : row.health >= 70 ? '#b45309' : '#c63b22' }">{{ row.health }}</b></template></el-table-column>
        <el-table-column prop="renew" label="续约" min-width="140" />
        <el-table-column label="操作" width="140" fixed="right">
          <template #default="{ row, $index }">
            <div class="gap-actions">
              <el-link type="primary" @click="c360(row)">档案</el-link>
              <el-link type="warning" @click="renew(row)">续约提醒</el-link>
              <el-link type="danger" @click="del($index)">删除</el-link>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <el-row :gutter="14">
      <el-col :md="12"><el-card header="服务档案">
        <el-table :data="services" size="small">
          <el-table-column prop="co" label="客户" width="120" /><el-table-column prop="tk" label="工单" min-width="160" />
          <el-table-column prop="sla" label="SLA 达成" width="80" /><el-table-column label="满意度" width="90"><template #default="{ row }"><el-tag :type="row.s >= 4.5 ? 'success' : 'warning'" size="small">{{ row.s }} / 5</el-tag></template></el-table-column>
        </el-table>
      </el-card></el-col>
      <el-col :md="12"><el-card header="交付项目台账（智象领航）">
        <el-table :data="projects" size="small">
          <el-table-column prop="p" label="项目" min-width="140" /><el-table-column prop="co" label="客户" width="110" />
          <el-table-column prop="m" label="里程碑" min-width="120" /><el-table-column prop="d" label="驻场" width="130" />
        </el-table>
      </el-card></el-col>
    </el-row>

    <el-dialog v-model="viewOpen" :title="'客户 360 · ' + (cur?.name || '')" width="600px">
      <el-descriptions :column="2" border size="small" v-if="cur">
        <el-descriptions-item label="行业/分级">{{ cur.ind }} · {{ cur.cls }}</el-descriptions-item>
        <el-descriptions-item label="归属销售">{{ cur.sales }}</el-descriptions-item>
        <el-descriptions-item label="本月 API 调用"><span class="mono">{{ cur.api }} 次</span></el-descriptions-item>
        <el-descriptions-item label="报告订单"><span class="mono">累计 {{ cur.orders }} 单</span></el-descriptions-item>
        <el-descriptions-item label="健康分"><b>{{ cur.health }}</b>（活跃×用量×付费×投诉）</el-descriptions-item>
        <el-descriptions-item label="续约"><span class="mono">{{ cur.renew }}</span></el-descriptions-item>
        <el-descriptions-item label="联系人矩阵" :span="2">6 人 · 决策链：授信部 → 风险委</el-descriptions-item>
      </el-descriptions>
      <div style="display:flex;gap:10px;margin-top:14px">
        <el-button type="primary" size="small" @click="$message.success('客户已分配给 ' + (cur?.sales || '') + ' · 行级数据权限同步生效')">分配销售</el-button>
        <el-button size="small" @click="renew(cur)">续约提醒</el-button>
      </div>
    </el-dialog>

    <el-dialog v-model="addOpen" title="新增客户" width="500px">
      <el-form label-width="110px">
        <el-form-item label="客户名称"><el-input v-model="addForm.name" /></el-form-item>
        <el-form-item label="行业归属"><el-select v-model="addForm.ind" style="width:100%"><el-option value="金融机构" /><el-option value="央企" /><el-option value="上市公司" /><el-option value="外贸企业" /><el-option value="其他" /></el-select></el-form-item>
        <el-form-item label="客户分级"><el-select v-model="addForm.cls" style="width:100%"><el-option value="A · 战略" /><el-option value="B · 重点" /><el-option value="C · 成长" /></el-select></el-form-item>
        <el-form-item label="归属销售"><el-select v-model="addForm.sales" style="width:100%"><el-option value="李四（武汉）" /><el-option value="王五（深圳）" /><el-option value="周七（北京）" /><el-option value="钱七（上海）" /></el-select></el-form-item>
      </el-form>
      <template #footer><el-button type="warning" @click="add">创建客户档案</el-button><el-button @click="addOpen = false">取消</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { CUSTS_INIT } from '../data/mock'

let seq = 45
const kw = ref('')
const custs = ref(CUSTS_INIT.map(c => ({ ...c })))
const filtered = computed(() => custs.value.filter(c => !kw.value || c.name.toLowerCase().includes(kw.value.toLowerCase())))
const viewOpen = ref(false); const cur = ref(null)
function c360(row) { cur.value = row; viewOpen.value = true }
function renew(row) { ElMessage.success(`续约提醒已创建：${row.name}（${row.renew}）· 提前 90 天启动`) }
function del(i) {
  ElMessageBox.confirm(`确认删除客户「${custs.value[i].name}」？仅超管可删，档案将归档留痕。`, '删除确认', { type: 'warning' })
    .then(() => { ElMessage.success('客户档案已删除并归档'); custs.value.splice(i, 1) })
    .catch(() => {})
}
const addOpen = ref(false)
const addForm = reactive({ name: '', ind: '金融机构', cls: 'A · 战略', sales: '李四（武汉）' })
function add() {
  if (!addForm.name) { ElMessage.warning('请填写客户名称'); return }
  custs.value.push({ id: 'C-' + String(1000 + seq++).slice(1), name: addForm.name, ind: addForm.ind, cls: addForm.cls, sales: addForm.sales, trend: '— 新建', health: 75, renew: '待签约', next: '首次拜访排期', api: '0', orders: 0 })
  addOpen.value = false
  ElMessage.success('客户档案已创建 · 已分配归属销售并生效行级权限')
}
const services = [
  { co: '华信银行', tk: '本月 3 件（已闭环 3）', sla: '100%', s: 5.0 },
  { co: '某央企信保', tk: '本月 1 件（处理中）', sla: '—', s: 4.8 },
  { co: '试点券商 A', tk: '本月 5 件（联调支持）', sla: '96%', s: 4.2 }
]
const projects = [
  { p: '智象领航 · 二期', co: '华信银行', m: '模型联调（3/5）', d: '模型 2 人 · 数据 1 人' },
  { p: '供应商风控定制', co: '头部跨境电商', m: 'POC 部署', d: '产品 1 人' }
]
</script>
