<template>
  <div class="layout">
    <!-- 左侧：仅展示当前一级下的二级菜单（扁平，无分组标题） -->
    <aside class="sidebar" :class="{ collapsed }">
      <div class="sidebar-logo">
        <span class="mark">CCX</span>
        <div v-if="!collapsed">
          <div class="nm">智象·海外云</div>
          <div class="nmsub">中诚信征信 · 海外征信</div>
        </div>
      </div>
      <div class="sidebar-menu">
        <div v-for="it in sideItems" :key="it.path" class="side-item" :class="{ active: isActive(it.path) }" @click="$router.push(it.path)">
          <el-icon><component :is="groupIcon" /></el-icon>
          <span v-if="!collapsed">{{ it.title }}</span>
        </div>
      </div>
    </aside>

    <div class="main">
      <!-- 顶部：一级导航（与左侧二级一一对应） -->
      <nav class="navbar">
        <span v-for="g in visibleGroups" :key="g.key" class="nav-item" :class="{ active: g.key === activeGroup }" @click="switchGroup(g)">{{ g.label }}</span>
        <div class="nav-right">
          <el-dropdown trigger="click" @command="onRole">
            <div class="nav-role">
              <span class="ava">{{ roleInfo.ava }}</span>
              <div><div class="un">{{ roleInfo.un }}</div><div class="ur">{{ roleInfo.ur }}</div></div>
              <el-icon style="font-size:12px"><ArrowDown /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <div style="padding:6px 14px;font-size:10.5px;color:#8494ac;letter-spacing:1px">切 换 视 角（权限演示）</div>
                <el-dropdown-item command="admin">🛡️ 系统管理员 · 可见全部</el-dropdown-item>
                <el-dropdown-item command="staff">🧑‍💼 平台员工 · 风控分析师</el-dropdown-item>
                <el-dropdown-item command="client">🏦 购买用户 · 华信银行</el-dropdown-item>
                <el-dropdown-item divided command="__profile">个人中心</el-dropdown-item>
                <el-dropdown-item command="__notify">消息通知</el-dropdown-item>
                <el-dropdown-item command="__orgs">切换机构</el-dropdown-item>
                <el-dropdown-item command="__logout" style="color:#c63b22">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          <el-icon style="cursor:pointer;font-size:17px" @click="collapsed = !collapsed"><Fold /></el-icon>
        </div>
      </nav>

      <!-- 面包屑 + 返回上一级 -->
      <div class="crumb-bar">
        <el-button v-if="canBack" size="small" @click="$router.back()" style="margin-right:2px">
          <el-icon style="margin-right:4px"><Back /></el-icon>返回上一级
        </el-button>
        <el-breadcrumb separator="/">
          <el-breadcrumb-item>{{ activeGroupLabel }}</el-breadcrumb-item>
          <el-breadcrumb-item>{{ route.meta.title }}</el-breadcrumb-item>
        </el-breadcrumb>
        <div class="head-right" style="flex:1">
          <slot name="crumb-extra" />
        </div>
      </div>

      <div class="page-area">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { NAV_GROUPS, groupOf } from '../config/nav'
import { useRoleStore } from '../stores/role'

const route = useRoute()
const router = useRouter()
const role = useRoleStore()
const collapsed = ref(false)
const roleInfo = computed(() => role.info)

const activeGroup = computed(() => route.meta.group || groupOf(route.path))
const activeGroupLabel = computed(() => NAV_GROUPS.find(g => g.key === activeGroup.value)?.label || '')
const groupIcon = computed(() => NAV_GROUPS.find(g => g.key === activeGroup.value)?.icon || 'Menu')
const visibleGroups = computed(() =>
  NAV_GROUPS.filter(g => g.items.some(i => i.roles.includes(role.current)))
)
const sideItems = computed(() => {
  const g = NAV_GROUPS.find(x => x.key === activeGroup.value)
  return (g?.items || []).filter(i => i.roles.includes(role.current))
})
const isActive = (p) => route.path === p || (p === '/product/company' && route.path.startsWith('/product/company/'))

function switchGroup(g) {
  const first = g.items.find(i => i.roles.includes(role.current))
  if (first) router.push(first.path)
}
const canBack = computed(() => window.history.length > 1 && route.path !== '/overview')
function onRole(cmd) {
  if (cmd.startsWith('__')) {
    const map = { __profile: '/profile', __notify: '/notify', __orgs: '/orgs' }
    if (map[cmd]) router.push(map[cmd])
    else if (cmd === '__logout') ElMessage.success('已安全退出登录')
  } else {
    role.switchRole(cmd)
    const cur = route.path
    const item = NAV_GROUPS.flatMap(g => g.items).find(i => i.path === cur)
    if (item && !item.roles.includes(role.current)) router.push('/overview')
  }
}
watch(() => route.path, () => { document.querySelector('.page-area')?.scrollTo(0, 0) })

/* 页面自适应：窄屏自动收起侧栏，宽屏自动展开 */
function fitLayout() { collapsed.value = window.innerWidth < 992 }
onMounted(() => { fitLayout(); window.addEventListener('resize', fitLayout) })
onBeforeUnmount(() => window.removeEventListener('resize', fitLayout))
</script>
