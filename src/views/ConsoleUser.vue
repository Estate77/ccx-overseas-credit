<template>
  <div>
    <div class="page-head">
      <div class="page-title">用户权限</div>
      <div class="head-right"><el-button type="warning" size="small" @click="savePerm">💾 保存权限变更</el-button></div>
    </div>
    <el-card header="角色权限矩阵（RBAC + 数据权限 ABAC · 点击格子切换）" style="margin-bottom:14px">
      <el-table :data="matrix" size="small">
        <el-table-column label="角色" width="120" fixed="left"><template #default="{ row }"><b>{{ row.role }}</b></template></el-table-column>
        <el-table-column v-for="(m, ci) in PERM_MODS" :key="m" :label="m" align="center">
          <template #default="{ row }">
            <span style="cursor:pointer;font-size:14px" :style="{ color: row.perms[ci] ? '#1e8e3e' : '#c9d3e0' }" @click="toggle(row, ci)">{{ row.perms[ci] ? '✓' : '—' }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <el-row :gutter="14">
      <el-col :md="10">
        <el-card header="组织架构与角色">
          <el-table :data="orgs" size="small">
            <el-table-column prop="k" label="组织/角色" width="130" /><el-table-column prop="d" label="说明" min-width="200" />
            <el-table-column label="状态" width="90"><template #default="{ row }"><el-tag size="small" :type="row.t">{{ row.s }}</el-tag></template></el-table-column>
          </el-table>
          <div style="text-align:right;margin-top:10px"><el-button size="small" plain @click="$message.success('已打开新建角色：可勾选菜单/按钮/字段三级权限并绑定数据范围')">＋ 新建角色</el-button></div>
        </el-card>
      </el-col>
      <el-col :md="14">
        <el-card header="审批流待办（权限申请 · 临时提权 · 大额折扣 · 报告加急）">
          <el-table :data="apprs" size="small">
            <el-table-column prop="no" label="单号" width="110" /><el-table-column prop="type" label="类型" width="110" />
            <el-table-column prop="who" label="申请人" width="80" /><el-table-column prop="what" label="事项" min-width="180" show-overflow-tooltip />
            <el-table-column label="状态" width="80"><template #default="{ row }"><el-tag :type="row.st === '待审批' ? 'warning' : 'success'" size="small">{{ row.st }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="110" fixed="right">
              <template #default="{ row, $index }">
                <div v-if="row.st === '待审批'" class="gap-actions"><el-link type="success" @click="appr($index, 1)">同意</el-link><el-link type="danger" @click="appr($index, 0)">驳回</el-link></div>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
        <el-card header="账号安全策略" style="margin-top:14px">
          <div style="font-size:12.5px;line-height:2.3">
            <div style="display:flex;justify-content:space-between;border-bottom:1px dashed #e8edf3;padding:6px 0"><span class="mut">多因子认证</span><el-switch v-model="mfa" /></div>
            <div style="display:flex;justify-content:space-between;border-bottom:1px dashed #e8edf3;padding:6px 0"><span class="mut">登录 IP 白名单</span><span>3 个出口 IP 段 <el-link type="primary" style="margin-left:6px" @click="$message.success('白名单编辑：58.49.130.0/24 · 121.36.0.0/16 · 203.0.113.0/24')">编辑</el-link></span></div>
            <div style="display:flex;justify-content:space-between;padding:6px 0"><span class="mut">强制改密策略（90 天）</span><el-button size="small" plain @click="$message.success('已向全员发送改密提醒')">下发提醒</el-button></div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { PERM_MODS, PERM_ROLES_INIT, APPRS } from '../data/mock'
import { useRoleStore } from '../stores/role'

const role = useRoleStore()
const matrix = PERM_ROLES_INIT.map(r => ({ role: r[0], perms: [...r[1]] }))
function toggle(row, ci) {
  if (row.role === '系统管理员') { ElMessage.warning('系统管理员为超管角色，权限不可回收'); return }
  row.perms[ci] = row.perms[ci] ? 0 : 1
}
function savePerm() { ElMessage.success(`权限矩阵已保存生效 · 变更留痕（操作人：${role.info.un} · 复核：合规-陈工）`) }
const orgs = [
  { k: '武汉总部', d: '数据 · 模型 · 产品 · 合规中心（86 账号）', s: '当前机构', t: 'success' },
  { k: '北京 / 上海 / 深圳', d: '区域销售与服务团队（24 / 18 / 12 账号）', s: '区域', t: 'primary' },
  { k: '预置角色', d: '销售 · 售前 · 运营 · 风控分析师 · 财务 · 合规 · 超管', s: '7 个', t: 'primary' },
  { k: '自定义角色', d: '海外产品经理 · 数据治理负责人 等', s: '4 个', t: 'warning' }
]
const apprs = ref(APPRS.map(a => ({ ...a })))
function appr(i, ok) { apprs.value[i].st = ok ? '已通过' : '已驳回'; ElMessage.success(`审批已${ok ? '通过' : '驳回'} · 留痕`) }
const mfa = ref(true)
</script>
