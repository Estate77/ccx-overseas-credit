import { createRouter, createWebHashHistory } from 'vue-router'
import { NAV_GROUPS } from '../config/nav'
import { useRoleStore } from '../stores/role'

const routes = NAV_GROUPS.flatMap(g => g.items.map(i => ({
  path: i.path,
  component: () => import(`../views/${viewPath(i.path)}.vue`),
  meta: { group: g.key, title: i.title }
})))
// 企业详情子路由
routes.push({
  path: '/product/company/:id',
  component: () => import('../views/CompanyDetail.vue'),
  meta: { group: 'product', title: '企业详情' }
})
routes.push({ path: '/', redirect: '/overview' })

function viewPath(p) {
  const map = {
    '/overview': 'Overview',
    '/product/company': 'CompanyList',
    '/product/reports': 'Reports',
    '/product/monitor': 'Monitor',
    '/product/ai': 'AiCenter',
    '/trade/object': 'TradeObject',
    '/trade/admission': 'TradeAdmission',
    '/trade/credit': 'TradeCredit',
    '/trade/monitor': 'TradeMonitor',
    '/trade/manage': 'TradeManage',
    '/trade/oversea': 'TradeOversea',
    '/trade/ops': 'TradeOps',
    '/data/ingest': 'DataIngest',
    '/data/dict': 'DataDict',
    '/data/quality': 'DataQuality',
    '/data/service': 'DataService',
    '/data/govern': 'DataGovern',
    '/console/user': 'ConsoleUser',
    '/console/account': 'ConsoleAccount',
    '/console/customer': 'ConsoleCustomer',
    '/console/market': 'ConsoleMarket',
    '/console/marketing': 'ConsoleMarketing',
    '/console/biz': 'ConsoleBiz',
    '/console/ops': 'ConsoleOps',
    '/profile': 'Profile',
    '/notify': 'Notify',
    '/orgs': 'Orgs'
  }
  return map[p] || 'Overview'
}

const router = createRouter({ history: createWebHashHistory(), routes })
router.beforeEach((to) => {
  const role = useRoleStore()
  const item = NAV_GROUPS.flatMap(g => g.items).find(i => i.path === to.path)
  if (item && !item.roles.includes(role.current)) {
    return { path: '/overview' }
  }
  return true
})
export default router
