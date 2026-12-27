<template>
  <div>
    <div class="page-head"><div class="page-title">业务中心</div></div>
    <el-row :gutter="14">
      <el-col :md="12">
        <el-card header="报告模板配置（章节开关即时生效 · 字段级权限管控）">
          <el-table :data="TPLS" size="small">
            <el-table-column prop="n" label="模板" width="110" /><el-table-column prop="v" label="版本" width="80" />
            <el-table-column prop="ch" label="章节开关" min-width="150" /><el-table-column prop="sla" label="SLA" width="110" />
            <el-table-column label="操作" width="120" fixed="right">
              <template #default="{ row, $index }">
                <div class="gap-actions">
                  <el-link type="primary" @click="$message.success(row.n + ' 章节开关面板：可逐章启用/停用，新订单即时生效')">章节</el-link>
                  <el-link type="primary" @click="tpl = $index; tplOpen = true">样例</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
        <el-card header="模型与评级配置（灰度与一键回滚）" style="margin-top:14px">
          <el-table :data="modelCfg" size="small">
            <el-table-column prop="k" label="配置项" width="120" /><el-table-column prop="v" label="内容" min-width="240" show-overflow-tooltip />
            <el-table-column label="操作" width="100" fixed="right"><template #default="{ row }"><el-link type="primary" @click="modelAction(row)">{{ row.act }}</el-link></template></el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :md="12">
        <el-card header="监控与预警规则配置">
          <div style="font-size:12.5px;line-height:2.1">
            <div><span class="mut">事件分类：</span>基本信息 52 · 持续运营 38 · 合规经营 34 · 司法涉诉 41 · 履约风险 33</div>
            <div><span class="mut">等级阈值：</span>警告（强推送+强制工单）/ 关注 / 提示 三档</div>
            <div><span class="mut">推送与频控：</span>渠道 × 等级矩阵 · 同一事件 24h 去重 · 关联事件合并</div>
          </div>
          <div style="text-align:right;margin-top:8px"><el-button size="small" type="primary" plain @click="$router.push('/product/monitor')">前往规则配置 →</el-button></div>
        </el-card>
        <el-card header="流程与 SLA" style="margin-top:14px">
          <div style="font-size:12.5px;line-height:2.4">
            <div style="display:flex;justify-content:space-between;border-bottom:1px dashed #e8edf3;padding:6px 0"><span class="mut">加急规则</span><span>加急单自动置顶派单 + 短信通知调研员</span><el-switch v-model="urgent" /></div>
            <div style="display:flex;justify-content:space-between;padding:6px 0"><span class="mut">质检规则</span><span>双人质检 · 退回重做闭环</span><el-switch v-model="qcRule" /></div>
          </div>
        </el-card>
        <el-card header="多租户与站点" style="margin-top:14px">
          <el-table :data="tenants" size="small">
            <el-table-column prop="co" label="客户实例" min-width="130" /><el-table-column prop="b" label="品牌化" min-width="160" />
            <el-table-column prop="hide" label="隐藏模块" min-width="130" /><el-table-column prop="v" label="版本" width="110" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
    <el-dialog v-model="tplOpen" title="报告样例（速达）" width="700px" top="5vh">
      <div style="font-size:12.5px;line-height:2">
        <b style="color:#0f3468">一、信用评价结论：</b>B+ / 72 · 违约概率较低 · 建议额度 €120–180 万<br>
        <b style="color:#0f3468">二、基本信息：</b>HRB 123456 · 成立 1987-04-12 · 注册资本 €450万 · Active<br>
        <b style="color:#0f3468">三、评分卡：</b>运营 30/40 · 财务 36/50 · 国家信用 7/10 · 调整 -1<br>
        <b style="color:#0f3468">四、制裁筛查：</b>欧盟关联方间接命中 8%（<25% 转人工复核）· 其余未命中<br>
        <b style="color:#0f3468">五、数据溯源与合规声明：</b>全字段可溯源 · 用途限定 · 留痕
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { TPLS } from '../data/mock'

const tpl = ref(0); const tplOpen = ref(false)
const urgent = ref(true); const qcRule = ref(true)
const modelCfg = [
  { k: '等级区间', v: 'AA ≥90 / A 80–89 / B+ 70–79 / B 60–69 / B- 50–59 / C 40–49 / D <40 / NR', act: '编辑' },
  { k: '调整项开关', v: '增信：央企持股 ✓ · 集团担保 ✓｜风险：制裁 ✓ · 经营异常 ✓ · 债务违约 ✓', act: '配置' },
  { k: '行业模型版本', v: '通用 v2.4 · 钢铁化工 v1.3 · 科技型 v1.1 · 贸易型 v1.2', act: '管理' },
  { k: '灰度与回滚', v: '新版评分卡灰度 3 家客户 · 可一键回滚至 v2.4', act: '一键回滚' }
]
function modelAction(row) {
  if (row.act === '一键回滚') ElMessage.success('已回滚至评分卡 v2.4 · 灰度客户已切回 · 变更留痕')
  else ElMessage.success(row.k + ' 配置面板已打开（双人复核后生效）')
}
const tenants = [
  { co: '华信银行', b: 'Logo + 域名 huaxin.ccx.cn', hide: '数据中心 / 配置后台', v: 'SaaS' },
  { co: '某央企信保', b: 'Logo + 独立域名', hide: '数据中心 / 海外交易', v: '本地化' },
  { co: '试点券商 A', b: '默认品牌', hide: '配置后台', v: 'SaaS（试用）' }
]
</script>
