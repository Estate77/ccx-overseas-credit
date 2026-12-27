<template>
  <div>
    <div class="page-head">
      <div class="page-title">海外交易</div>
    </div>
    <el-row :gutter="14" style="margin-bottom:14px">
      <el-col v-for="t in tiers" :key="t.name" :md="8">
        <el-card :header="t.icon + ' ' + t.name">
          <div style="font-size:22px;font-weight:800" :style="{ color: t.color }">{{ t.eta }}</div>
          <div class="mut" style="font-size:12px;margin-top:4px">{{ t.scene }} · {{ t.price }}</div>
          <el-button :type="t.btn" size="small" style="margin-top:8px" @click="$message.success(t.name + ' 下单页已打开（同信用报告页下单流程）')">下单</el-button>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="14" style="margin-bottom:14px">
      <el-col :md="14">
        <el-card header="制裁与出口管制核查（10+ 组织名单 · 间接控股穿透）">
          <el-table :data="SANCTASKS" size="small">
            <el-table-column prop="co" label="企业" min-width="170" show-overflow-tooltip />
            <el-table-column prop="lists" label="核查名单" min-width="160" />
            <el-table-column label="结果" width="170"><template #default="{ row }"><el-tag :type="row.res === '未命中' ? 'success' : 'warning'" size="small">{{ row.res }}</el-tag></template></el-table-column>
            <el-table-column prop="note" label="备注" min-width="180" show-overflow-tooltip />
          </el-table>
        </el-card>
      </el-col>
      <el-col :md="10">
        <el-card header="国别风险（主权评级 · 数据透明度）">
          <el-table :data="countryRisks" size="small">
            <el-table-column prop="c" label="国家" width="130" />
            <el-table-column label="主权评级" width="120"><template #default="{ row }"><el-tag :type="row.t" size="small">{{ row.sov }}</el-tag></template></el-table-column>
            <el-table-column prop="trans" label="数据透明度" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
    <el-card header="海外实地调查 / 资产盘点（75+ 国家 · 预约制 · GPS 定位与影像存证）">
      <el-table :data="OFIELDS" size="small">
        <el-table-column prop="no" label="调查单号" width="140" />
        <el-table-column prop="co" label="企业" min-width="170" show-overflow-tooltip />
        <el-table-column prop="ctry" label="国家" width="100" />
        <el-table-column prop="scope" label="核查范围" min-width="220" />
        <el-table-column label="状态" min-width="190"><template #default="{ row }"><el-tag :type="row.st.startsWith('已完成') ? 'success' : 'warning'" size="small">{{ row.st }}</el-tag></template></el-table-column>
        <el-table-column label="操作" width="100" fixed="right"><template #default><el-link type="primary" @click="$message.success('调查报告已出件：含 GPS 定位 / 影像存证 / 访谈记录')">查看报告</el-link></template></el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import { SANCTASKS, OFIELDS } from '../data/mock'

const tiers = [
  { icon: '⚡', name: '速达报告', eta: '30–50 分钟', scene: '初筛场景', price: '¥680 / 份', color: '#b45309', btn: 'warning' },
  { icon: '📊', name: '标准报告', eta: '3–7 个工作日', scene: '授信审批', price: '¥2,800 / 份', color: '#0f3468', btn: 'primary' },
  { icon: '💎', name: '增值报告', eta: '7–9 个工作日', scene: '大额交易 · 分析师洞察', price: '¥8,800 / 份', color: '#7c5cbf', btn: 'primary' }
]
const countryRisks = [
  { c: '🇩🇪 德国', sov: 'AAA', t: 'success', trans: '高（14 维）' },
  { c: '🇦🇪 阿联酋', sov: 'AA', t: 'success', trans: '中高' },
  { c: '🇮🇳 印度', sov: 'BBB-', t: 'warning', trans: '中高' },
  { c: '🇧🇷 巴西', sov: 'BB', t: 'warning', trans: '中（西/葡语源）' },
  { c: '🇹🇷 土耳其', sov: 'B+（波动）', t: 'danger', trans: '中' }
]
</script>
