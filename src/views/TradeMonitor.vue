<template>
  <div>
    <div class="page-head"><div class="page-title">交易监控</div></div>
    <el-row :gutter="14" style="margin-bottom:14px">
      <el-col :md="8"><el-card header="🤝 客商监控"><div style="font-size:12.5px;color:#5b6b84">1,204 家 · 回款风险：逾期指数 / 涉诉 / 履约恶化</div></el-card></el-col>
      <el-col :md="8"><el-card header="📦 供应商监控"><div style="font-size:12.5px;color:#5b6b84">486 家 · 交付与合规：产能 / 制裁 / 断供信号</div></el-card></el-col>
      <el-col :md="8"><el-card header="⚔️ 竞争对手监控"><div style="font-size:12.5px;color:#5b6b84">152 家 · 商业情报：投资并购 / 产能 / 海关动向</div></el-card></el-col>
    </el-row>
    <el-card header="监控对象与动态额度（预警触发后自动重算，可直接执行处置）" style="margin-bottom:14px">
      <el-table :data="monObjs" size="small" height="330">
        <el-table-column label="监控对象" min-width="200" show-overflow-tooltip><template #default="{ row }"><span class="link-text" @click="coByName(row.co)">{{ row.co }}</span></template></el-table-column>
        <el-table-column prop="type" label="类型" width="80" />
        <el-table-column prop="ev" label="最新事件" min-width="200" show-overflow-tooltip />
        <el-table-column label="动态评级" width="120"><template #default="{ row }"><b>{{ row.rate }}</b></template></el-table-column>
        <el-table-column prop="sug" label="额度建议" min-width="200" show-overflow-tooltip />
        <el-table-column label="处置状态" width="90"><template #default="{ row }"><el-tag :type="row.act === '待执行' ? 'danger' : row.act === '观察中' ? 'warning' : 'success'" size="small">{{ row.act }}</el-tag></template></el-table-column>
        <el-table-column label="操作" width="90" fixed="right"><template #default="{ row, $index }"><el-link v-if="row.act === '待执行'" type="warning" @click="exec($index)">执行处置</el-link></template></el-table-column>
      </el-table>
    </el-card>
    <el-row :gutter="14">
      <el-col :md="12">
        <el-card header="风险传导预警（沿股权 / 担保链）">
          <el-table :data="SPREADS" size="small">
            <el-table-column prop="path" label="传导路径" min-width="220" show-overflow-tooltip><template #default="{ row }"><span class="mono">{{ row.path }}</span></template></el-table-column>
            <el-table-column label="等级" width="80"><template #default="{ row }"><el-tag :type="row.lvl === '警告' ? 'danger' : 'warning'" size="small">{{ row.lvl }}</el-tag></template></el-table-column>
            <el-table-column prop="impact" label="影响" min-width="180" show-overflow-tooltip />
            <el-table-column label="操作" width="90"><template #default><el-link type="primary" @click="$message.success('传导链路详情：逐层持股比例与传导系数已在画像「股权穿透」页呈现')">查看链路</el-link></template></el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :md="12">
        <el-card header="动态重评记录（入模事件触发 → 模型重算）">
          <el-table :data="RE_EVALS" size="small">
            <el-table-column prop="co" label="企业" min-width="150" />
            <el-table-column label="评级变化" width="110"><template #default="{ row }"><b style="color:#c63b22">{{ row.from }} → {{ row.to }}</b></template></el-table-column>
            <el-table-column prop="ev" label="触发事件" min-width="170" show-overflow-tooltip />
            <el-table-column prop="time" label="时间" width="110" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { MON_OBJS, SPREADS, RE_EVALS, COMPANIES } from '../data/mock'

const monObjs = ref(MON_OBJS.map(m => ({ ...m })))
function exec(i) { monObjs.value[i].act = '已执行'; ElMessage.success('额度处置已执行：' + monObjs.value[i].sug + ' · 结果已推送风控云平台 + OA/邮箱') }
function coByName(n) { const c = COMPANIES.find(x => x.name === n); if (c) window.location.hash = '#/product/company/' + c.id }
</script>
