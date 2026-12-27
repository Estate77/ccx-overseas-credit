<template>
  <div>
    <div class="page-head"><div class="page-title">个人中心</div></div>
    <el-row :gutter="14">
      <el-col :md="12">
        <el-card header="账号信息">
          <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px">
            <span style="width:46px;height:46px;font-size:18px;background:#c9a063;color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700">{{ roleInfo.ava }}</span>
            <div><div style="font-size:15px;font-weight:700;color:#0f3468">{{ roleInfo.un }}</div><div class="mut" style="font-size:12px">{{ roleInfo.ur }}</div></div>
          </div>
          <el-descriptions :column="1" border size="small">
            <el-descriptions-item label="所属机构">中诚信征信 · 总部（武汉）</el-descriptions-item>
            <el-descriptions-item label="最近登录">2026-12-21 09:12 · IP 58.49.130.22（武汉）</el-descriptions-item>
            <el-descriptions-item label="登录设备">Windows · Chrome 141</el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>
      <el-col :md="12">
        <el-card header="安全设置">
          <div style="font-size:12.5px;line-height:2.3">
            <div style="display:flex;justify-content:space-between;border-bottom:1px dashed #e8edf3;padding:6px 0"><span class="mut">登录密码</span><el-button size="small" plain @click="$message.success('密码修改链接已发送至绑定邮箱')">修改密码</el-button></div>
            <div style="display:flex;justify-content:space-between;border-bottom:1px dashed #e8edf3;padding:6px 0"><span class="mut">双因子认证</span><el-tag type="success" size="small">已开启</el-tag></div>
            <div style="display:flex;justify-content:space-between;padding:6px 0"><span class="mut">会话有效期</span><span>无操作 12 小时自动过期</span></div>
          </div>
        </el-card>
        <el-card header="最近操作日志" style="margin-top:14px">
          <el-table :data="logs" size="small">
            <el-table-column prop="t" label="时间" width="120" /><el-table-column prop="a" label="操作" min-width="200" /><el-table-column prop="ip" label="来源 IP" width="130" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoleStore } from '../stores/role'

const role = useRoleStore()
const roleInfo = computed(() => role.info)
const logs = [
  { t: '12-21 09:12', a: '登录系统', ip: '58.49.130.22' },
  { t: '12-20 17:45', a: '调整数据源 S9 评估权重', ip: '58.49.130.22' },
  { t: '12-20 10:22', a: '导出企业信用速览报告（Muster）', ip: '58.49.130.22' }
]
</script>
