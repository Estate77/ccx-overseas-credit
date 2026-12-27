<template>
  <div>
    <div class="page-head">
      <div class="page-title">消息通知</div>
      <div class="head-right search-bar">
        <el-select v-model="cat" placeholder="全部类型" clearable style="width:110px"><el-option v-for="t in ['预警', '审批', '系统', '营销']" :key="t" :label="t" :value="t" /></el-select>
        <el-select v-model="read" placeholder="全部状态" clearable style="width:110px"><el-option label="未读" value="0" /><el-option label="已读" value="1" /></el-select>
        <el-button plain @click="markAll">全部标为已读</el-button>
      </div>
    </div>
    <el-card>
      <div v-for="(n, i) in filtered" :key="i" style="display:flex;gap:12px;padding:12px 6px;border-bottom:1px solid #eef2f7;align-items:flex-start;cursor:pointer" @click="n.read = true">
        <span style="font-size:16px">{{ n.t === '预警' ? '🚨' : n.t === '审批' ? '📝' : n.t === '营销' ? '📣' : '🔔' }}</span>
        <div style="flex:1;min-width:0">
          <div style="font-size:13px" :style="{ fontWeight: n.read ? 500 : 700, color: n.read ? '#5b6b84' : '#0f3468' }">{{ n.read ? '' : '● ' }}{{ n.title }}
            <el-tag size="small" :type="tagType(n.t)" style="margin-left:6px">{{ n.t }}</el-tag>
          </div>
          <div class="mut" style="font-size:12px;margin-top:2px">{{ n.d }}</div>
        </div>
        <span class="mut" style="font-size:11.5px;flex-shrink:0">{{ n.time }}</span>
      </div>
      <div v-if="!filtered.length" class="mut" style="text-align:center;padding:30px">当前筛选条件下暂无消息</div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { NOTIFY } from '../data/mock'

const cat = ref(''); const read = ref('')
const list = ref(NOTIFY.map(n => ({ ...n })))
const filtered = computed(() => list.value.filter(n =>
  (!cat.value || n.t === cat.value) && (read.value === '' || String(n.read ? 1 : 0) === read.value)
))
function tagType(t) { return { 预警: 'danger', 审批: 'warning', 营销: 'info' }[t] || 'primary' }
function markAll() { list.value.forEach(n => (n.read = true)); ElMessage.success('已将全部未读标记为已读') }
</script>
