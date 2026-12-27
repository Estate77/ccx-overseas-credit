<template>
  <div>
    <div class="page-head"><div class="page-title">运营治理</div></div>
    <el-row :gutter="14">
      <el-col :md="12">
        <el-card header="数据分级与保护策略">
          <el-table :data="grades" size="small">
            <el-table-column label="级别" width="80"><template #default="{ row }"><el-tag :type="row.t" size="small">{{ row.k }}</el-tag></template></el-table-column>
            <el-table-column prop="d" label="示例数据" min-width="200" />
            <el-table-column prop="p" label="保护策略" min-width="220" />
          </el-table>
        </el-card>
        <el-card header="审计日志（权限变更 · 敏感数据查看 · 留痕 12 个月）" style="margin-top:14px">
          <el-table :data="auditLogs" size="small">
            <el-table-column prop="t" label="时间" width="110" /><el-table-column prop="w" label="操作人" width="80" />
            <el-table-column prop="a" label="操作" min-width="220" show-overflow-tooltip /><el-table-column prop="r" label="复核人" width="110" />
          </el-table>
        </el-card>
      </el-col>
      <el-col :md="12">
        <el-card header="系统运行监控">
          <div style="font-size:12.5px;line-height:2.2">
            <div style="display:flex;justify-content:space-between;border-bottom:1px dashed #e8edf3;padding:6px 0"><span class="mut">用户/角色/权限</span><span>86 内部账号 · 23 机构子账号</span><el-link type="primary" @click="$router.push('/console/user')">管理 →</el-link></div>
            <div style="display:flex;justify-content:space-between;border-bottom:1px dashed #e8edf3;padding:6px 0"><span class="mut">接入状态</span><span>8 源在线 · S5 延迟已切备用</span><el-tag type="success" size="small">正常</el-tag></div>
            <div style="display:flex;justify-content:space-between;border-bottom:1px dashed #e8edf3;padding:6px 0"><span class="mut">处理状态</span><span>今日批次 1.2 万次校验 · 通过 99.4%</span><el-tag type="success" size="small">正常</el-tag></div>
            <div style="display:flex;justify-content:space-between;padding:6px 0"><span class="mut">服务状态</span><span>46 服务 · SLA 99.96%</span><el-tag type="success" size="small">正常</el-tag></div>
          </div>
        </el-card>
        <el-card header="异常告警与处置" style="margin-top:14px">
          <el-table :data="alerts" size="small">
            <el-table-column prop="t" label="时间" width="110" /><el-table-column prop="d" label="异常告警" min-width="200" />
            <el-table-column label="处置" min-width="170"><template #default="{ row }"><span v-if="row.done" class="mut">{{ row.s }}</span><el-tag v-else type="warning" size="small">待处置</el-tag></template></el-table-column>
            <el-table-column label="操作" width="80"><template #default="{ row, $index }"><el-link v-if="!row.done" type="warning" @click="handle($index)">处置</el-link></template></el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { GOVALERTS } from '../data/mock'

const grades = [
  { k: '公开', t: 'success', d: '工商登记 · 专利 · 海关脱敏统计', p: '授权客户可查 · 可导出（水印留痕）' },
  { k: '内部', t: 'primary', d: '评分卡入模指标 · 衍生指标', p: '内部角色可见 · 导出需审批' },
  { k: '敏感', t: 'warning', d: 'UBO 明细 · 制裁命中详情 · 财务明细', p: '列级脱敏 · 二次授权 · 留痕 12 个月' },
  { k: '机密', t: 'danger', d: '授权采集的发票 / 税务数据', p: '仅授权链内可见 · 出域阻断 · 专项审计' }
]
const auditLogs = [
  { t: '12-21 09:12', w: '管理员', a: '登录系统（IP 白名单校验通过）', r: '—' },
  { t: '12-20 17:45', w: '李四', a: '调整 S9 评估权重（合规 15%→20%）', r: '管理员（双人复核）' },
  { t: '12-20 15:20', w: '张三', a: '查看海外增值报告分析师结论（字段级权限）', r: '自动留痕' },
  { t: '12-19 11:03', w: '周七', a: '申请临时提权：客户档案导出（审批通过）', r: '合规-陈工' }
]
const alerts = ref(GOVALERTS.map(a => ({ ...a })))
function handle(i) { alerts.value[i].done = true; alerts.value[i].s = '已通知客户扩容配额 · 升配谈判任务已建'; ElMessage.success('告警已处置留痕') }
</script>
