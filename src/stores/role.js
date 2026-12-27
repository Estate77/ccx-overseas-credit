import { defineStore } from 'pinia'
import { ElMessage } from 'element-plus'

export const ROLES = {
  admin: { un: '管理员', ur: '系统管理员 · 中诚信征信', ava: '管' },
  staff: { un: '张三', ur: '风控分析师 · 平台员工', ava: '张' },
  client: { un: '李经理', ur: '购买用户 · 华信银行授信部', ava: '李' }
}

export const useRoleStore = defineStore('role', {
  state: () => ({ current: 'admin' }),
  getters: {
    info: (s) => ROLES[s.current]
  },
  actions: {
    switchRole(r) {
      this.current = r
      ElMessage.success(`已切换视角：${ROLES[r].un}（${{ admin: '系统管理员', staff: '平台员工', client: '购买用户' }[r]}）`)
    }
  }
})
