// 一级导航分组与二级页面（一一对应；侧边栏仅展示二级，路径用面包屑呈现）
export const NAV_GROUPS = [
  { key: 'overview', label: '平台总览', icon: 'HomeFilled',
    items: [{ path: '/overview', title: '平台总览', roles: ['admin', 'staff', 'client'] }] },
  { key: 'product', label: '产品中心', icon: 'Grid',
    items: [
      { path: '/product/company', title: '企业全景画像', roles: ['admin', 'staff', 'client'] },
      { path: '/product/reports', title: '信用报告', roles: ['admin', 'staff', 'client'] },
      { path: '/product/monitor', title: '动态监控', roles: ['admin', 'staff', 'client'] },
      { path: '/product/ai', title: 'AI助手', roles: ['admin', 'staff', 'client'] }
    ] },
  { key: 'trade', label: '客户交易', icon: 'ShoppingCart',
    items: [
      { path: '/trade/object', title: '交易对象', roles: ['admin', 'staff', 'client'] },
      { path: '/trade/admission', title: '交易准入', roles: ['admin', 'staff', 'client'] },
      { path: '/trade/credit', title: '信用评估', roles: ['admin', 'staff', 'client'] },
      { path: '/trade/monitor', title: '交易监控', roles: ['admin', 'staff', 'client'] },
      { path: '/trade/manage', title: '交易管理', roles: ['admin', 'staff', 'client'] },
      { path: '/trade/oversea', title: '海外交易', roles: ['admin', 'staff', 'client'] },
      { path: '/trade/ops', title: '运营管理', roles: ['admin', 'staff', 'client'] }
    ] },
  { key: 'data', label: '数据中心', icon: 'Coin',
    items: [
      { path: '/data/ingest', title: '数据接入', roles: ['admin', 'staff'] },
      { path: '/data/dict', title: '数据字典', roles: ['admin', 'staff'] },
      { path: '/data/quality', title: '数据质量', roles: ['admin', 'staff'] },
      { path: '/data/service', title: '数据服务', roles: ['admin', 'staff'] },
      { path: '/data/govern', title: '运营治理', roles: ['admin', 'staff'] }
    ] },
  { key: 'console', label: '配置与运营后台', icon: 'Setting',
    items: [
      { path: '/console/user', title: '用户权限', roles: ['admin'] },
      { path: '/console/account', title: '账号配置', roles: ['admin'] },
      { path: '/console/customer', title: '客户管理', roles: ['admin'] },
      { path: '/console/market', title: '市场管理', roles: ['admin'] },
      { path: '/console/marketing', title: '营销管理', roles: ['admin'] },
      { path: '/console/biz', title: '业务中心', roles: ['admin'] },
      { path: '/console/ops', title: '运营分析', roles: ['admin'] }
    ] },
  { key: 'account', label: '账户中心', icon: 'User',
    items: [
      { path: '/profile', title: '个人中心', roles: ['admin', 'staff', 'client'] },
      { path: '/notify', title: '消息通知', roles: ['admin', 'staff', 'client'] },
      { path: '/orgs', title: '切换机构', roles: ['admin', 'staff', 'client'] }
    ] }
]

export function groupOf(path) {
  if (path.startsWith('/product/company/')) return 'product'
  return NAV_GROUPS.find(g => g.items.some(i => i.path === path))?.key || 'overview'
}
export function titleOf(path) {
  if (path.startsWith('/product/company/')) return '企业详情'
  return NAV_GROUPS.flatMap(g => g.items).find(i => i.path === path)?.title || ''
}
