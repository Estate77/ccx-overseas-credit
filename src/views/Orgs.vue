<template>
  <div>
    <div class="page-head"><div class="page-title">切换机构</div></div>
    <el-row :gutter="14">
      <el-col v-for="o in orgs" :key="o.n" :md="6">
        <el-card :class="{ cur: o.cur }">
          <template #header>{{ o.icon }} {{ o.n }} <el-tag v-if="o.cur" type="success" size="small" style="margin-left:6px">当前机构</el-tag></template>
          <div style="font-size:12.5px;line-height:2;color:#5b6b84">
            我的角色：<b>{{ o.role }}</b><br>数据范围：{{ o.scope }}<br>成员：{{ o.members }}
          </div>
          <el-button v-if="!o.cur" type="primary" size="small" style="margin-top:8px" @click="$message.success('已切换至：' + o.n)">切换到此机构</el-button>
          <el-button v-else size="small" style="margin-top:8px;opacity:.6" disabled>当前使用中</el-button>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
const orgs = [
  { n: '中诚信征信 · 总部', icon: '🏛️', cur: true, role: '系统管理员', scope: '全域（国内 + 海外 200+ 国家）', members: '86 内部账号 · 23 机构子账号' },
  { n: '北京办公室', icon: '🏢', role: '管理员', scope: '华北区域客户 · 海外只读', members: '24 个账号' },
  { n: '上海办公室', icon: '🏢', role: '管理员', scope: '华东区域客户 · 海外只读', members: '18 个账号' },
  { n: '深圳办公室', icon: '🏢', role: '管理员', scope: '华南区域客户 · 跨境电商客户群', members: '12 个账号' }
]
</script>
