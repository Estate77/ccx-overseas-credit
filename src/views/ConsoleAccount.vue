<template>
  <div>
    <div class="page-head"><div class="page-title">账号配置</div></div>
    <el-row :gutter="14" style="margin-bottom:14px">
      <el-col :md="12">
        <el-card header="内部账号（与 HR 系统联动 · 可新增/删除）">
          <div style="display:flex;justify-content:flex-end;margin-bottom:8px"><el-button type="primary" size="small" @click="innerAddOpen = true">＋ 新增账号</el-button></div>
          <el-table :data="inner" size="small" height="280">
            <el-table-column prop="name" label="姓名" width="80" /><el-table-column prop="dept" label="部门 · 区域" min-width="130" />
            <el-table-column prop="role" label="角色" width="110" />
            <el-table-column label="状态" width="110"><template #default="{ row }"><el-tag :type="row.st === '在职' ? 'success' : row.st.includes('冻结') ? 'warning' : 'primary'" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="130" fixed="right">
              <template #default="{ row, $index }">
                <div class="gap-actions">
                  <el-link :type="row.st === '在职' ? 'warning' : 'success'" @click="toggleInner($index)">{{ row.st === '在职' ? '冻结' : '恢复' }}</el-link>
                  <el-link type="danger" @click="delInner($index)">删除</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :md="12">
        <el-card header="客户侧账号（主/子账号体系 · 席位与并发 · 可新增/删除）">
          <div style="display:flex;justify-content:flex-end;margin-bottom:8px"><el-button type="primary" size="small" @click="clientAddOpen = true">＋ 新增客户账号</el-button></div>
          <el-table :data="clients" size="small" height="280">
            <el-table-column prop="co" label="客户" min-width="150" show-overflow-tooltip /><el-table-column prop="sub" label="主/子账号" width="130" />
            <el-table-column prop="seat" label="席位" width="60" /><el-table-column prop="quota" label="日上限" width="90" />
            <el-table-column label="状态" width="80"><template #default="{ row }"><el-tag :type="row.st === '生效中' ? 'success' : 'warning'" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="140" fixed="right">
              <template #default="{ row, $index }">
                <div class="gap-actions">
                  <el-link type="primary" @click="editSeats(row)">席位</el-link>
                  <el-link type="danger" @click="delClient($index)">删除</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="14">
      <el-col :md="13">
        <el-card header="开放接口配置（华信银行示例）">
          <el-table :data="apiCfg" size="small">
            <el-table-column prop="k" label="配置项" width="130" /><el-table-column prop="v" label="值" min-width="200" />
            <el-table-column label="操作" width="100"><template #default="{ row }"><el-link type="primary" @click="apiAction(row)">{{ row.act }}</el-link></template></el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :md="11">
        <el-card header="免密 / 委托授权配置">
          <el-table :data="AUTHS" size="small">
            <el-table-column prop="item" label="授权项" min-width="150" /><el-table-column prop="sub" label="主体" min-width="150" show-overflow-tooltip />
            <el-table-column label="状态" width="120"><template #default="{ row }"><el-tag :type="row.st.includes('到期') ? 'warning' : row.st.includes('已签') ? 'success' : 'primary'" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="90"><template #default="{ row }"><el-link type="primary" @click="$message.success(row.st.includes('到期') ? '续签提醒已发送客户管理员' : '授权协议原件已归档 · 可在线查看')">{{ row.st.includes('到期') ? '发起续签' : '查看协议' }}</el-link></template></el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>

    <el-dialog v-model="innerAddOpen" title="新增内部账号（HR 联动）" width="460px">
      <el-form label-width="90px"><el-form-item label="姓名"><el-input v-model="innerForm.name" /></el-form-item>
        <el-form-item label="部门"><el-input v-model="innerForm.dept" placeholder="如：风控 · 武汉" /></el-form-item>
        <el-form-item label="角色"><el-select v-model="innerForm.role" style="width:100%"><el-option v-for="r in ['售前/销售', '风控分析师', '运营', '财务', '合规', '超管']" :key="r" :label="r" :value="r" /></el-select></el-form-item>
      </el-form>
      <template #footer><el-button type="warning" @click="addInner">开通账号</el-button><el-button @click="innerAddOpen = false">取消</el-button></template>
    </el-dialog>
    <el-dialog v-model="clientAddOpen" title="新增客户侧账号" width="480px">
      <el-form label-width="110px"><el-form-item label="客户名称"><el-input v-model="clientForm.co" /></el-form-item>
        <el-form-item label="可开通账号数"><el-input-number v-model="clientForm.seat" :min="1" /></el-form-item>
        <el-form-item label="单账号日上限"><el-input-number v-model="clientForm.quota" :min="100" :step="100" /></el-form-item>
        <el-form-item label="并发数"><el-input-number v-model="clientForm.conc" :min="1" /></el-form-item>
      </el-form>
      <template #footer><el-button type="warning" @click="addClient">开通</el-button><el-button @click="clientAddOpen = false">取消</el-button></template>
    </el-dialog>
    <el-dialog v-model="seatOpen" title="席位与并发配置" width="460px">
      <el-form label-width="140px">
        <el-form-item label="可开通账号数"><el-input-number v-model="seatForm.seat" :min="1" /></el-form-item>
        <el-form-item label="单账号日查询上限"><el-input-number v-model="seatForm.quota" :min="100" :step="100" /></el-form-item>
        <el-form-item label="并发数"><el-input-number v-model="seatForm.conc" :min="1" /></el-form-item>
      </el-form>
      <template #footer><el-button type="warning" @click="saveSeats">保存配置</el-button><el-button @click="seatOpen = false">取消</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { INNER_ACCTS_INIT, CLIENT_ACCTS_INIT, AUTHS } from '../data/mock'

const inner = ref(INNER_ACCTS_INIT.map(a => ({ ...a })))
const innerAddOpen = ref(false)
const innerForm = reactive({ name: '', dept: '', role: '售前/销售' })
function addInner() {
  if (!innerForm.name) { ElMessage.warning('请填写姓名'); return }
  inner.value.push({ ...innerForm, st: '在职' }); innerAddOpen.value = false
  ElMessage.success(`${innerForm.name} 账号已开通 · 权限按角色自动绑定`)
}
function toggleInner(i) {
  const a = inner.value[i]
  if (a.st === '在职') { a.st = '离职冻结中'; ElMessage.success(a.name + ' 已冻结 · T+3 回收权限') }
  else { a.st = '在职'; ElMessage.success(a.name + ' 已恢复 · 权限重算完成') }
}
function delInner(i) {
  ElMessageBox.confirm(`确认删除账号「${inner.value[i].name}」？删除后权限与数据访问全部回收（留痕）。`, '删除确认', { type: 'warning' })
    .then(() => { ElMessage.success(inner.value[i].name + ' 账号已删除 · 变更留痕'); inner.value.splice(i, 1) })
    .catch(() => {})
}

const clients = ref(CLIENT_ACCTS_INIT.map(c => ({ ...c })))
const clientAddOpen = ref(false)
const clientForm = reactive({ co: '', seat: 10, quota: 1000, conc: 20 })
function addClient() {
  if (!clientForm.co) { ElMessage.warning('请填写客户名称'); return }
  clients.value.push({ ...clientForm, sub: '1 主 + 0 子', st: '生效中' })
  clientAddOpen.value = false
  ElMessage.success(clientForm.co + ' 客户账号已开通 · 主账号初始密码已短信通知')
}
function delClient(i) {
  ElMessageBox.confirm(`确认删除客户账号「${clients.value[i].co}」？该客户全部子账号将被停用（可恢复）。`, '删除确认', { type: 'warning' })
    .then(() => { ElMessage.success('客户账号已删除 · 留痕'); clients.value.splice(i, 1) })
    .catch(() => {})
}
const seatOpen = ref(false); const seatForm = reactive({ co: '', seat: 0, quota: 0, conc: 0 })
function editSeats(row) { Object.assign(seatForm, row); seatOpen.value = true }
function saveSeats() {
  const c = clients.value.find(x => x.co === seatForm.co)
  if (c) Object.assign(c, { seat: seatForm.seat, quota: seatForm.quota, conc: seatForm.conc })
  seatOpen.value = false
  ElMessage.success('席位与并发配置已保存生效')
}
const apiCfg = [
  { k: 'API Key / Secret', v: 'sk-hx-****-7f2a（2 个 · 90 天轮换）', act: '轮换密钥' },
  { k: '调用白名单 IP', v: '3 个出口 IP 段', act: '编辑' },
  { k: '接口权限包', v: '企业全景 · 制裁筛查 · 股权穿透 · 报告下单', act: '编辑' },
  { k: '限流阈值', v: 'QPS 20 · 日配额 40,000 次', act: '编辑' },
  { k: '沙箱环境', v: '已开通 · 联调数据与生产隔离', act: '关闭' }
]
function apiAction(row) {
  if (row.act === '轮换密钥') { row.v = `sk-hx-****-${Math.random().toString(16).slice(2, 6)}（轮换于 2026-12-21 · 旧密钥 24h 后失效）`; ElMessage.success('API Key 已轮换 · 新密钥加密下发') }
  else ElMessage.success(row.k + ' 配置已保存（双人复核）')
}
</script>
