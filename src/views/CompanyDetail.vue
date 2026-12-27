<template>
  <div>
    <div class="page-head">
      <div class="page-title">{{ co.name }}</div>
      <div class="head-right">
        <span class="page-sub">统一编号 {{ co.regno }} · 成立 {{ co.found }} · 数据更新 {{ co.upd }}</span>
        <el-button type="primary" size="small" @click="addMonitor">➕ 加入动态监控</el-button>
        <el-button size="small" @click="$router.push('/product/reports')">📄 生成信用报告</el-button>
        <el-button type="warning" size="small" @click="quotaOpen = true">🧮 额度测算</el-button>
        <el-button size="small" @click="exportOpen = true">⬇️ 导出报告</el-button>
      </div>
    </div>
    <el-card style="margin-bottom:14px">
      <div style="display:flex;align-items:center;gap:24px;flex-wrap:wrap">
        <div style="font-size:32px">{{ co.flag }}</div>
        <div style="flex:1;min-width:260px">
          <div style="font-size:16px;font-weight:700;color:#0f3468">{{ co.name }} <span class="mut" style="font-weight:400;font-size:12.5px">{{ co.ind }}</span></div>
          <div class="mut" style="font-size:12.5px;margin-top:4px">法定代表人 {{ co.legal }} · 员工 {{ co.emp }} · 注册资本 {{ co.cap }} · 状态 <el-tag type="success" size="small">Active</el-tag></div>
          <div class="mut" style="font-size:12.5px;margin-top:3px">国家主权信用 <b style="color:#1e8e3e">{{ co.sov }}</b>（中诚信国际）· 建议策略：{{ co.risk }}</div>
          <div style="margin-top:8px"><el-tag :type="co.warnType" effect="plain">{{ co.warn }}</el-tag></div>
        </div>
        <div style="text-align:center">
          <el-progress type="dashboard" :percentage="co.score" :width="110" :color="co.score >= 70 ? '#d97706' : (co.score >= 50 ? '#2e7dd1' : '#c63b22')">
            <template #default><b style="font-size:26px">{{ co.score }}</b><div class="mut" style="font-size:11px">综合评分</div></template>
          </el-progress>
          <div style="margin-top:6px"><span class="grade-badge" :class="gradeClass(co.grade)" style="font-size:16px;padding:3px 16px">{{ co.grade }}</span></div>
        </div>
      </div>
    </el-card>

    <el-card>
      <el-tabs>
        <el-tab-pane label="综合评分与评分卡">
          <div v-for="(d, i) in dims" :key="d.n">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;font-size:12.5px">
              <span style="width:80px;color:#64748b;flex-shrink:0">{{ d.n }}</span>
              <el-progress :percentage="d.pct" :stroke-width="9" :color="d.color" style="flex:1" :show-text="false" />
              <b style="width:60px;text-align:right">{{ d.adj !== undefined ? (d.adj > 0 ? '+' : '') + d.adj : d.g + ' / ' + d.m }}</b>
              <el-link type="primary" :underline="false" @click="d.open = !d.open">{{ d.open ? '收起 ▴' : '展开 ▾' }}</el-link>
            </div>
            <div v-if="d.open" style="background:#f6f9fc;border-radius:8px;padding:10px 14px;margin:-2px 0 10px;font-size:12.5px">
              <div v-for="s in d.subs" :key="s[0]" style="display:flex;justify-content:space-between;padding:3px 0;border-bottom:1px dashed #e4e9f1"><span>{{ s[0] }}</span><b>{{ s[1] }}</b></div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;border-top:2px solid #e7ebf3;padding-top:10px;font-size:13px">
            <span style="width:80px;color:#0f3468;font-weight:700">综合评分</span>
            <el-progress :percentage="total" :stroke-width="10" :color="co.score >= 70 ? '#d97706' : '#c63b22'" style="flex:1" :show-text="false" />
            <b style="font-size:15px">{{ total }} / 100</b><span class="grade-badge" :class="gradeClass(co.grade)">{{ co.grade }}</span>
          </div>
        </el-tab-pane>
        <el-tab-pane label="基本信息">
          <el-descriptions :column="2" border size="small" style="margin-bottom:12px">
            <el-descriptions-item label="法定代表人">{{ co.legal }}</el-descriptions-item>
            <el-descriptions-item label="经营范围">{{ co.biz }}</el-descriptions-item>
            <el-descriptions-item label="资质认证">{{ co.cert }}</el-descriptions-item>
            <el-descriptions-item label="合规记录"><el-tag type="success" size="small">良好 · 近 5 年无重大处罚</el-tag></el-descriptions-item>
          </el-descriptions>
          <el-table :data="sanctions" size="small">
            <el-table-column prop="k" label="来源（点击溯源）" width="180"><template #default="{ row }"><span class="link-text" @click="trace(row.k)">{{ row.k }}</span></template></el-table-column>
            <el-table-column prop="v" label="说明" />
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="股权穿透 / UBO">
          <div style="font-size:12.5px;line-height:2.4">
            <div><span class="mut">持股 100% ↓</span> <el-tag>Holding AG 荷兰 · 控股平台</el-tag></div>
            <div style="margin-left:32px"><el-tag type="info">{{ co.name }} 当前主体</el-tag></div>
            <div style="margin-left:64px"><span class="mut">├─ 100%</span> <el-tag>Muster Asia Ltd</el-tag></div>
            <div style="margin-left:64px"><span class="mut">└─ 60%</span> <el-tag>Muster Trading GmbH</el-tag> <el-tag type="warning" size="small" v-if="co.id === 'C1'">⚠ 制裁关联方路径</el-tag></div>
          </div>
          <el-alert type="info" :closable="false" style="margin-top:10px">
            <b>最终受益人（UBO）：</b>Dr. Heinrich Muster · 持股 42.3% · 逐层相乘加总 · ≥25% 披露 · 官方登记簿 + 证照交叉验证
            <el-link type="primary" :underline="false" style="margin-left:6px" @click="trace('S2 股权穿透')">溯源 →</el-link>
          </el-alert>
        </el-tab-pane>
        <el-tab-pane label="制裁与负面">
          <el-table :data="sancList" size="small">
            <el-table-column prop="list" label="管控清单" min-width="220" />
            <el-table-column label="筛查结果" width="140"><template #default="{ row }"><el-tag :type="row.type" size="small">{{ row.res }}</el-tag></template></el-table-column>
            <el-table-column prop="note" label="命中详情" />
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="财务表现">
          <el-row :gutter="20">
            <el-col :span="9">
              <el-card style="text-align:center">
                <div style="font-size:13px;font-weight:700;margin-bottom:6px">五维财务画像（行业分位）</div>
                <svg width="230" height="200" viewBox="0 0 270 230">
                  <polygon points="135,25 226,90 192,195 78,195 44,90" fill="none" stroke="#d8e0eb" />
                  <polygon points="135,38 214,96 187,190 83,185 55,95" fill="rgba(201,160,99,.16)" stroke="#c9a063" stroke-width="2" />
                  <text x="120" y="16" font-size="11" fill="#7a8aa5">增长能力</text><text x="232" y="88" font-size="11" fill="#7a8aa5">盈利能力</text>
                  <text x="196" y="212" font-size="11" fill="#7a8aa5">偿债能力</text><text x="56" y="212" font-size="11" fill="#7a8aa5">周转能力</text><text x="8" y="88" font-size="11" fill="#7a8aa5">财务规模</text>
                </svg>
              </el-card>
            </el-col>
            <el-col :span="15">
              <el-table :data="finRows" size="small">
                <el-table-column prop="k" label="指标" width="180" /><el-table-column prop="v" label="数值" /><el-table-column prop="p" label="行业分位" width="90" />
              </el-table>
            </el-col>
          </el-row>
        </el-tab-pane>
        <el-tab-pane label="海关贸易">
          <div class="kpi-grid" style="margin:0 0 12px">
            <div class="kpi-card"><div class="kpi-label">贸易记录</div><div class="kpi-val" style="font-size:19px">1,247 条</div><div class="kpi-delta mut">近5年 · 12 国海关</div></div>
            <div class="kpi-card"><div class="kpi-label">主要贸易伙伴国</div><div class="kpi-val" style="font-size:19px">中国 / 美 / 波</div></div>
            <div class="kpi-card"><div class="kpi-label">自华进口占比</div><div class="kpi-val" style="font-size:19px">41%</div><div class="kpi-delta up">供应链依赖中国零部件</div></div>
          </div>
          <el-table :data="customs" size="small">
            <el-table-column prop="d" label="日期" width="110" /><el-table-column prop="hs" label="HS/描述" /><el-table-column prop="r" label="路线" width="140" />
            <el-table-column prop="a" label="金额" width="130" /><el-table-column prop="p" label="交易对手" />
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="风险舆情">
          <el-timeline>
            <el-timeline-item v-for="n in news" :key="n.t" :timestamp="n.t" :type="n.type">
              <b style="color:#0f3468">{{ n.title }}</b>
              <div class="mut" style="font-size:12.5px">{{ n.d }} <el-tag size="small" :type="n.tag" style="margin-left:6px">{{ n.src }}</el-tag></div>
            </el-timeline-item>
          </el-timeline>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 额度测算 -->
    <el-dialog v-model="quotaOpen" title="额度测算 · Muster 示例" width="620px" @opened="runQuota">
      <div v-if="quotaLoading" style="text-align:center;padding:36px;color:#7a8aa5"><el-icon class="is-loading" :size="22"><Loading /></el-icon><div style="margin-top:8px">正在调用额度模型…</div></div>
      <div v-else>
        <div class="score-result"><span class="big">120–180 万</span><div><b style="color:#0f3468">建议赊销额度区间（单主体 · €）</b><div class="mut" style="font-size:12px;margin-top:3px">B+ / 72 · 模型置信度 82% · 含 20% 安全边际</div></div></div>
        <div style="font-size:12.5px;line-height:2;margin-top:12px">
          <b style="color:#0f3468">测算依据：</b><br>· 偿债能力因子（流动比率 1.6、产权比率 0.9）行业分位 72–78%<br>· 付款表现因子（逾期付款指数 18/100 · 优）<br>· 交易稳定性（近 12 月订单波动率 低）· 国别系数（AAA）· 行业系数（装备制造）<br><span class="mut">输出留痕可审计（模型版本 ovs-quota-2.1）</span>
        </div>
        <div style="text-align:right;margin-top:14px"><el-button type="warning" @click="$message.success('授信建议书已生成')">生成授信建议书</el-button></div>
      </div>
    </el-dialog>

    <!-- 导出 -->
    <el-dialog v-model="exportOpen" title="报告导出 · Muster" width="640px">
      <div style="border:1px solid #e4e9f1;border-radius:10px;padding:18px;background:#fcfdfe">
        <div style="text-align:center;border-bottom:2px solid #0f3468;padding-bottom:12px;margin-bottom:14px">
          <div style="letter-spacing:4px;color:#c9a063;font-weight:700;font-size:12px">中诚信征信 · CCX CREDIT</div>
          <div style="font-size:18px;font-weight:800;color:#0f3468;margin-top:6px">企业信用速览报告</div>
          <div class="mut" style="font-size:11.5px;margin-top:4px">报告编号 RPT-EXP-{{ co.id }}-1221 · 生成 2026-12-21 · 数据截至 {{ co.upd }}</div>
        </div>
        <div style="display:flex;align-items:center;gap:14px"><span style="font-size:13px;color:#5b6b84">信用评价</span><span class="grade-badge" :class="gradeClass(co.grade)" style="font-size:15px;padding:3px 14px">{{ co.grade }} / {{ co.score }}</span></div>
        <div style="font-size:12.5px;line-height:2;margin-top:10px"><b style="color:#0f3468">数据溯源：</b>本报告全部字段可溯源（来源/口径/更新频率），合规标签：授权使用。用途限定：仅供授权客户内部风险评估使用。</div>
      </div>
      <template #footer><el-button type="warning" @click="$message.success('已生成 PDF（含溯源附件）')">⬇ 下载 PDF（带水印与溯源附件）</el-button><el-button @click="exportOpen = false">关闭</el-button></template>
    </el-dialog>

    <!-- 溯源弹窗 -->
    <el-dialog v-model="traceOpen" :title="'字段来源追溯 · ' + traceKey" width="440px">
      <el-descriptions :column="1" border size="small">
        <el-descriptions-item v-for="(l, i) in traceRows" :key="i" :label="traceLabels[i]">{{ i + 1 }}. {{ l }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { COMPANIES, gradeClass, TRACE } from '../data/mock'

const route = useRoute()
const co = computed(() => COMPANIES.find(c => c.id === route.params.id) || COMPANIES[0])
const dims = ref([
  { n: '运营实力', g: 30, m: 40, pct: 75, color: '#c9a063', open: false, subs: [['基本素质（成立39年 · 注册资本€450万）', '65%'], ['经营治理（3家对外投资 · 无重要工商变更）', '90%'], ['竞争能力（4类资质 · 47项专利）', '55%'], ['宏观环境（机械制造 · 区域经济良好）', '68%']] },
  { n: '财务表现', g: 36, m: 50, pct: 72, color: '#2e7dd1', open: false, subs: [['盈利能力（营业利润率 8.4%）', '74%'], ['周转能力（总资产周转率 1.1）', '66%'], ['偿债能力（流动比率 1.6）', '78%'], ['财务规模（营收 €8,600万）', '70%']] },
  { n: '国家信用', g: 7, m: 10, pct: 70, color: '#1e8e3e', open: false, subs: [['主权信用评级 AAA', '85%'], ['国家数据透明度：高（14维）', '80%']] },
  { n: '调整项', adj: -1, pct: 18, color: '#c63b22', open: false, subs: [['增信项：无央企/国企持股', '0'], ['风险项：欧盟制裁关联方（间接8%）', '-1']] }
])
const total = computed(() => dims.value.reduce((a, d) => a + (d.adj !== undefined ? d.adj : d.g), 0))
const sanctions = [
  { k: 'S1 官方登记簿', v: '企业状态 Active · 无注销/吊销记录' },
  { k: 'S2 全球登记数据', v: '资质 4 类 · 47 项专利 · 无经营异常' },
  { k: 'S3 制裁名单', v: '欧盟关联方间接命中 8%（<25%）· 已转人工复核' }
]
const sancList = [
  { list: '美国 OFAC / 联合国 / 英国 / 日本 / 澳洲 / 瑞士', type: 'success', res: '未命中', note: '—' },
  { list: '欧盟 金融制裁名单', type: 'danger', res: '关联方命中', note: '经 Trading Affiliate 路径间接持股 8%（<25%），转人工复核' },
  { list: '行业/区域黑名单', type: 'success', res: '未命中', note: '—' }
]
const finRows = [
  { k: '营业收入（FY）', v: '€86.0M（USD 93.4M 折算）', p: '62%' }, { k: '营业利润率', v: '8.4%', p: '71%' },
  { k: '净资产收益率', v: '11.2%', p: '68%' }, { k: '资产负债率', v: '52%', p: '74%' },
  { k: '流动比率', v: '1.6', p: '78%' }, { k: '逾期付款指数', v: '18 / 100（低风险）', p: '80%' }
]
const customs = [
  { d: '2026-11-28', hs: '846210 金属切削机床', r: '深圳→汉堡 海运', a: 'USD 2,340,000', p: '深圳XX精密器械（供应商）' },
  { d: '2026-11-02', hs: '846694 机床零件', r: '宁波→汉堡 海运', a: 'USD 682,400', p: '宁波XX传动（供应商）' },
  { d: '2026-10-19', hs: '845811 数控车床（出口）', r: '汉堡→休斯顿', a: 'USD 1,120,000', p: 'TexasXX Industrial（买家）' }
]
const news = [
  { t: '2026-11-20', type: 'warning', title: '欧盟拟对第三国机床加征关税', d: '或影响出口毛利 2–3pct。', tag: 'warning', src: 'S7 舆情' },
  { t: '2026-11-02', type: 'primary', title: '注册资本变更：€420万 → €450万', d: '股东会决议增资，无异常信号。', tag: 'info', src: 'S1 登记簿' },
  { t: '2026-10-08', type: 'success', title: '增持亚太子公司至 100%', d: '完成亚太渠道整合，集团管控增强。', tag: 'success', src: 'S2 股权' },
  { t: '2026-09-12', type: 'danger', title: '欧盟制裁名单命中关联方（间接 8%）', d: '间接持股低于 25% 披露阈值，转人工复核。', tag: 'danger', src: 'S3 制裁' },
  { t: '2026-06-30', type: 'success', title: '公开五轴联动数控加工方法发明专利', d: '累计 47 项（已授权 25）。', tag: 'success', src: 'S8 专利' }
]
const traceLabels = ['源系统', '原始字段', '转换规则', '责任人/组', '合规状态']
const traceOpen = ref(false); const traceKey = ref(''); const traceRows = ref([])
function trace(k) { const d = TRACE[k]; if (!d) return; traceKey.value = k; traceRows.value = d; traceOpen.value = true }
const quotaOpen = ref(false); const quotaLoading = ref(true)
function runQuota() { quotaLoading.value = true; setTimeout(() => (quotaLoading.value = false), 900) }
const exportOpen = ref(false)
function addMonitor() { ElMessage.success(`已将「${co.value.name}」加入动态监控 · 7×24 自动巡检已开启`) }
</script>
