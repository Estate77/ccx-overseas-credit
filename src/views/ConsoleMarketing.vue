<template>
  <div>
    <div class="page-head"><div class="page-title">营销管理</div></div>
    <el-row :gutter="14">
      <el-col :md="12">
        <el-card header="产品与定价配置（保存后同步销售前台）">
          <el-table :data="prices" size="small" height="280">
            <el-table-column prop="p" label="产品" width="110" /><el-table-column prop="price" label="定价" width="150" />
            <el-table-column prop="disc" label="折扣策略" min-width="170" />
            <el-table-column label="操作" width="80" fixed="right"><template #default="{ row, $index }"><el-link type="primary" @click="editPrice($index)">改价</el-link></template></el-table-column>
          </el-table>
        </el-card>
        <el-card header="促销与试用活动（可直接上线 / 暂停）" style="margin-top:14px">
          <el-table :data="promos" size="small">
            <el-table-column prop="n" label="活动" min-width="110" /><el-table-column prop="rule" label="规则" min-width="200" show-overflow-tooltip />
            <el-table-column prop="eff" label="效果" width="110" />
            <el-table-column label="状态" width="80"><template #default="{ row }"><el-tag :type="row.on ? 'success' : 'info'" size="small">{{ row.on ? '上线中' : '已暂停' }}</el-tag></template></el-table-column>
            <el-table-column label="操作" width="70" fixed="right"><template #default="{ row }"><el-link :type="row.on ? 'warning' : 'success'" @click="togglePromo(row)">{{ row.on ? '暂停' : '上线' }}</el-link></template></el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :md="12">
        <el-card header="营销自动化（场景化触达 · 规则可开关）">
          <el-table :data="autos" size="small" height="280">
            <el-table-column prop="n" label="触发场景" min-width="150" /><el-table-column prop="act" label="动作" min-width="180" show-overflow-tooltip />
            <el-table-column prop="cnt" label="本月触达" width="120" />
            <el-table-column label="开关" width="80"><template #default="{ row }"><el-switch v-model="row.on" @change="chgAuto(row)" /></template></el-table-column>
          </el-table>
        </el-card>
        <el-card header="内容排期" style="margin-top:14px">
          <el-table :data="contents" size="small">
            <el-table-column prop="n" label="内容" min-width="200" /><el-table-column prop="t" label="排期" width="110" />
            <el-table-column prop="st" label="状态" width="90"><template #default="{ row }"><el-tag :type="row.st === '已发布' ? 'success' : 'warning'" size="small">{{ row.st }}</el-tag></template></el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
    <el-dialog v-model="priceOpen" :title="'修改定价 · ' + (cur?.p || '')" width="420px">
      <el-form label-width="90px"><el-form-item label="新定价"><el-input v-model="priceVal" /></el-form-item></el-form>
      <template #footer><el-button type="warning" @click="savePrice">保存（同步销售前台）</el-button><el-button @click="priceOpen = false">取消</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { PRICES, PROMOS, AUTOS } from '../data/mock'

const prices = ref(PRICES.map(p => ({ ...p })))
const promos = ref(PROMOS.map(p => ({ ...p })))
const autos = ref(AUTOS.map(a => ({ ...a })))
const priceOpen = ref(false); const cur = ref(null); const priceVal = ref('')
function editPrice(i) { cur.value = prices.value[i]; priceVal.value = prices.value[i].price; priceOpen.value = true }
function savePrice() { cur.value.price = priceVal.value; priceOpen.value = false; ElMessage.success(cur.value.p + ' 定价已更新并同步销售前台') }
function togglePromo(row) { row.on = !row.on; ElMessage.success(`「${row.n}」已${row.on ? '上线' : '暂停'} · 即时生效并留痕`) }
function chgAuto(row) { ElMessage.success(`自动化规则「${row.n}」已${row.on ? '启用' : '停用'}`) }
const contents = [
  { n: '《中企出海合规指南 2027 版》', t: '2027-01', st: '制作中' },
  { n: '智象海外云产品发布会', t: '2027-02', st: '筹备中' },
  { n: '《海外征信白皮书》', t: '已发布', st: '已发布' }
]
</script>
