<template>
  <div>
    <div class="page-head">
      <div class="page-title">信用报告</div>
      <div class="page-sub">速达 · 标准 · 增值 三档 · 点击卡片查看报告样例全文</div>
    </div>
    <el-row :gutter="14">
      <el-col v-for="t in tiers" :key="t.key" :md="8">
        <el-card :header="t.icon + ' ' + t.name" shadow="hover" @click="tpl = t.key; tplOpen = true" style="cursor:pointer">
          <div style="font-size:24px;font-weight:800" :style="{ color: t.color }">{{ t.eta }}</div>
          <div style="font-size:12.5px;line-height:2;color:#5b6b84;margin-top:6px">
            <div v-for="f in t.feats" :key="f">✓ {{ f }}</div>
          </div>
          <div style="margin-top:10px;display:flex;gap:8px">
            <el-button :type="t.btn" style="flex:1" @click.stop="orderOpen = true; form.tier = t.key">立即下单</el-button>
            <el-button plain @click.stop="tpl = t.key; tplOpen = true">报告样例</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-card header="报告订单（点击订单号查看流转进度）" style="margin-top:14px">
      <el-table :data="orders" size="small" height="300">
        <el-table-column label="订单号" width="170"><template #default="{ row }"><span class="link-text mono" @click="track(row)">{{ row.no }}</span></template></el-table-column>
        <el-table-column prop="time" label="时间" width="110" />
        <el-table-column prop="co" label="企业" min-width="180" show-overflow-tooltip />
        <el-table-column prop="tier" label="档位" width="70" />
        <el-table-column label="状态" width="140"><template #default="{ row }"><el-tag :type="row.cls" size="small">{{ row.st }}</el-tag></template></el-table-column>
        <el-table-column prop="eta" label="交付" width="110" />
      </el-table>
    </el-card>

    <!-- 下单 -->
    <el-dialog v-model="orderOpen" :title="'下单确认 · ' + currentTier.name" width="560px">
      <el-form label-width="140px" size="default">
        <el-form-item label="标的企业"><el-input v-model="form.co" /></el-form-item>
        <el-form-item label="产品档位"><el-input :model-value="currentTier.name + '（预计交付 ' + currentTier.eta + '）'" disabled /></el-form-item>
        <el-form-item label="交付方式"><el-select v-model="form.del" style="width:100%"><el-option value="在线查看 + PDF 下载" /><el-option value="邮箱推送" /><el-option value="API 回调交付" /></el-select></el-form-item>
        <el-form-item label="用途限定（合规）"><el-select v-model="form.use" style="width:100%"><el-option value="授信审批" /><el-option value="供应商准入" /><el-option value="合规尽调 / KYB" /></el-select></el-form-item>
        <el-form-item label="支付方式"><el-select v-model="form.pay" style="width:100%"><el-option value="账户余额" /><el-option value="对公转账" /><el-option value="包年套餐抵扣" /></el-select></el-form-item>
      </el-form>
      <div class="score-result" style="margin-top:4px"><span class="big" style="font-size:22px">¥ {{ currentTier.price.toLocaleString() }}</span><div><b style="color:#0f3468">{{ currentTier.name }}</b><div class="mut" style="font-size:12px">预计交付 {{ currentTier.eta }}</div></div></div>
      <template #footer><el-button type="warning" @click="submit">确认支付并提交订单</el-button><el-button @click="orderOpen = false">取消</el-button></template>
    </el-dialog>

    <!-- 流转轨迹 -->
    <el-dialog v-model="trackOpen" :title="'订单流转轨迹 · ' + trackNo" width="520px">
      <el-timeline>
        <el-timeline-item v-for="s in trackSteps" :key="s[0]" :timestamp="s[0]">{{ s[1] }}</el-timeline-item>
      </el-timeline>
    </el-dialog>

    <!-- 报告样例 -->
    <el-dialog v-model="tplOpen" :title="'报告样例 · ' + (tiers.find(t => t.key === tpl)?.name || '')" width="760px" top="6vh">
      <div style="max-height:58vh;overflow-y:auto;padding-right:6px">
        <div style="text-align:center;border-bottom:2px solid #0f3468;padding:14px 0 16px;margin-bottom:16px">
          <div style="letter-spacing:4px;color:#c9a063;font-weight:700;font-size:12px">中诚信征信 · CCX CREDIT · 智象海外云</div>
          <div style="font-size:19px;font-weight:800;color:#0f3468;margin-top:8px">Muster Maschinenbau GmbH</div>
          <div style="font-size:13px;font-weight:600;color:#5b6b84;margin-top:4px">{{ tiers.find(t => t.key === tpl)?.name }}</div>
          <div class="mut" style="font-size:11.5px;margin-top:6px">报告编号 TPL-2026 · 生成 2026-12-21 · 数据截至 2026-12-18 · 保密文件 请勿外传</div>
        </div>
        <template v-for="sec in tplSections" :key="sec.t">
          <div style="font-weight:700;color:#0f3468;font-size:13px;border-left:3px solid #c9a063;padding-left:9px;margin:14px 0 8px">{{ sec.t }}</div>
          <div v-html="sec.body" style="font-size:12.5px;line-height:2"></div>
        </template>
        <div style="font-weight:700;color:#0f3468;font-size:13px;border-left:3px solid #c9a063;padding-left:9px;margin:14px 0 8px">数据溯源与合规声明</div>
        <div style="font-size:12px;line-height:2;color:#5b6b84">本报告全部字段可溯源（来源 / 口径 / 更新频率 / 责任人）。数据来源：官方合规授权公开数据 + 持牌机构发布数据。用途限定：仅供授权客户内部风险评估使用。免责：本报告基于截至数据日可获得的信息，不构成投资或法律意见。</div>
      </div>
      <template #footer><el-button type="warning" @click="$message.success('样例报告 PDF 已生成（带水印与溯源附件）')">⬇ 下载完整样例 PDF</el-button><el-button @click="tplOpen = false">关闭</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'

const tiers = [
  { key: 'express', icon: '⚡', name: '海外速达报告', eta: '30–50 分钟', price: 680, color: '#b45309', btn: 'warning', feats: ['企业评级与额度', '基本面信息', '股权结构与穿透', '制裁与负面'] },
  { key: 'standard', icon: '📊', name: '海外标准报告', eta: '3–7 个工作日', price: 2800, color: '#0f3468', btn: 'primary', feats: ['速达全部内容', '国家经济概览', '进出口 / 供应商', '行业与国别分析'] },
  { key: 'premium', icon: '💎', name: '海外增值报告', eta: '7–9 个工作日', price: 8800, color: '#7c5cbf', btn: 'primary', feats: ['标准全部内容', '分析师关键洞察', '风险舆情深读', '人工尽调复核'] }
]
const currentTier = computed(() => tiers.find(t => t.key === form.tier) || tiers[0])
const form = reactive({ tier: 'express', co: 'Muster Maschinenbau GmbH', del: '在线查看 + PDF 下载', use: '授信审批', pay: '账户余额' })
const orderOpen = ref(false)
const orders = ref([
  { no: 'TRD-20261221-0018', time: '12-21 09:40', co: 'PT Nusantara Logistik', tier: '速达', st: '已交付', cls: 'success', eta: '38 分钟 ✓' },
  { no: 'TRD-20261220-0016', time: '12-20 16:22', co: 'Sao Paulo Comercio LTDA', tier: '增值', st: '分析师终审中', cls: 'primary', eta: '预计 12-24' },
  { no: 'TRD-20261220-0015', time: '12-20 10:31', co: 'Bharat Steel Works Pvt Ltd', tier: '标准', st: '调研中 · 3/7天', cls: 'warning', eta: '预计 12-27' }
])
let seq = 19
function submit() {
  const no = `TRD-20261221-00${seq++}`
  orders.value.unshift({ no, time: '12-21 10:12', co: form.co, tier: currentTier.value.name.slice(2, 4), st: '已受理 · 排产中', cls: 'warning', eta: currentTier.value.eta })
  orderOpen.value = false
  ElMessage.success(`订单 ${no} 已提交 · 预计交付 ${currentTier.value.eta}`)
}
const trackOpen = ref(false); const trackNo = ref(''); const trackSteps = ref([])
const TRACKS = {
  'TRD-20261221-0018': [['12-21 09:40', '订单受理 · 用途限定声明已留痕'], ['12-21 09:41', '数据归集完成 · S1/S2/S3 实时取数'], ['12-21 09:52', '报告生成完成'], ['12-21 10:18', '质检通过 · 交付（38 分钟）']],
  'TRD-20261220-0016': [['12-20 16:22', '订单受理 · 增值报告'], ['12-20 16:30', '分析师团队接单'], ['12-20 18:00', '数据与舆情深读完成'], ['当前', '分析师终审中 · 预计 12-24 交付']],
  'TRD-20261220-0015': [['12-20 10:31', '订单受理 · 标准报告'], ['12-20 11:00', '调研员接单'], ['当前', '调研中 · 进度 3/7 天']]
}
function track(row) { trackNo.value = row.no; trackSteps.value = TRACKS[row.no] || [['—', '流转中']]; trackOpen.value = true }

const tplOpen = ref(false); const tpl = ref('express')
const tplSections = computed(() => {
  const base = [
    { t: '一、信用评价结论', body: '<div style="background:#fbfaf6;border:1px solid #e8e2d2;border-radius:9px;padding:12px 14px"><span class="grade-badge g-Bp" style="font-size:15px;padding:3px 14px">B+ / 72</span>　违约概率：较低 · 建议策略：常规合作　建议额度：<b>€120–180 万</b>（ovs-quota-2.1）</div><div style="margin-top:8px">综合评价：主体成立 39 年，经营治理稳定，财务结构稳健；关注点为欧盟制裁名单间接关联（8%&lt;25%）。整体信用风险较低。</div>' },
    { t: '二、企业基本信息', body: '注册号 HRB 123456 · 成立 1987-04-12 · 法定代表人 Dr. Heinrich Muster · 注册资本 €450 万 · 员工 850 人 · 状态 <b>Active 经营正常</b><br><span class="mut" style="font-size:11.5px">来源：S1 官方登记簿（2026-11）· 字段级溯源见附件 A</span>' },
    { t: '三、可解释评分卡', body: '运营实力 30/40（75%）· 财务表现 36/50（72%）· 国家信用 7/10（70%）· 调整项 <b style="color:#c63b22">-1</b> → 综合 <b>72 / B+ 较低风险</b>（模型 ovs-scorecard-2.4）' },
    { t: '四、股权穿透与最终受益人', body: 'Muster Holding AG（荷兰）100% → 当前主体 → 亚太子公司 100% · 关联贸易公司 60%。<br><b>最终受益人：</b>Dr. Heinrich Muster，持股 42.3%，穿透 2 层，证照交叉核验通过。' },
    { t: '五、制裁与负面筛查', body: '美国 OFAC / 联合国 / 英国 / 日本 / 澳洲 / 瑞士：<b style="color:#1e8e3e">未命中</b><br>欧盟金融制裁名单：<b style="color:#c63b22">关联方命中</b>（间接 8%&lt;25%，转人工复核）<br>行业/区域黑名单：未命中' }
  ]
  const std = [
    { t: '六、财务表现（FY）', body: '营业收入 €86.0M · 营业利润率 8.4%（71 分位）· 净资产收益率 11.2% · 资产负债率 52% · 逾期付款指数 18/100（低）' },
    { t: '七、国家经济概览（德国）', body: '主权信用 <b>AAA</b>（中诚信国际）。GDP 增长预计 2026 年 1.4%、2027 年 2.1%；通胀回落但服务业仍偏高。数据透明度：<b>高</b>（14 维）。国别风险：低。' },
    { t: '八、进出口与核心交易对手', body: '近 12 月记录 214 条 · 自华进口占比 41%。<br>2026-11-28 · 846210 机床 · 深圳→汉堡 · USD 2.34M · 深圳XX精密（供应商）<br>2026-10-19 · 845811 数控车床 · 汉堡→休斯顿 · USD 1.12M · TexasXX Industrial（买家）' }
  ]
  const pre = [
    { t: '九、分析师洞察', body: '① 关税风险：欧盟拟对第三国机床加征关税，或压缩出口毛利 2–3pct（出口占比约 34%），建议授信方案预留缓冲。<br>② 制裁传导：间接关联持股仅 8%，实质控制风险有限，建议合同加入合规陈述与终止条款。<br>③ 增长动能：亚太整合完成 + 专利持续产出，中期竞争力稳中有升。<br>④ 综合建议：常规授信 + 季度监控。' },
    { t: '十、风险舆情摘要', body: '2026-11-20 欧盟机床关税评估（或影响毛利 2–3pct）<br>2026-09-12 制裁关联方入列（间接 8%，人工复核中）<br>2026-10-08 增持亚太子公司至 100%（无负面信号）' }
  ]
  if (tpl.value === 'express') return base
  if (tpl.value === 'standard') return [...base, ...std]
  return [...base, ...std, ...pre]
})
</script>
