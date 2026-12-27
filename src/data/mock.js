// 全量 mock 数据（从 v5 原型迁移）
export const COMPANIES = [
  { id: 'C1', name: 'Muster Maschinenbau GmbH', flag: '🇩🇪', country: '德国', ind: '通用设备制造', grade: 'B+', score: 72, sov: 'AAA', risk: '较低 · 建议常规合作', emp: '850 人', found: '1987-04-12', regno: 'HRB 123456', cap: '€450万', legal: 'Dr. Heinrich Muster', biz: '机床设计制造、工业自动化设备、精密零部件', cert: '4 类资质认证 · 47 项专利', upd: '2026-12-18', warn: '⚠ 制裁关联方复核中', warnType: 'warning' },
  { id: 'C2', name: 'PT Nusantara Logistik', flag: '🇮🇩', country: '印尼', ind: '物流运输', grade: 'B', score: 68, sov: 'BBB', risk: '适中 · 建议常规合作', emp: '1,240 人', found: '2009-08-03', regno: 'NIB 9120104454', cap: 'IDR 860亿', legal: 'Budi Santoso', biz: '海运货代、仓储配送、跨境物流', cert: 'ISO 9001', upd: '2026-12-17', warn: '无重大风险', warnType: 'success' },
  { id: 'C3', name: 'Bharat Steel Works Pvt Ltd', flag: '🇮🇳', country: '印度', ind: '钢铁冶炼', grade: 'B', score: 65, sov: 'BBB-', risk: '适中 · 关注票据到期', emp: '3,400 人', found: '2005-02-17', regno: 'CIN U27105PN2005PTC', cap: 'INR 42亿', legal: 'Rakesh Sharma', biz: '特种钢冶炼、钢材深加工、出口贸易', cert: 'BIS 认证', upd: '2026-12-16', warn: '票据到期 €86万', warnType: 'warning' },
  { id: 'C4', name: 'Sao Paulo Comercio LTDA', flag: '🇧🇷', country: '巴西', ind: '大宗贸易', grade: 'C', score: 44, sov: 'BB', risk: '高 · 建议压缩敞口、担保增信', emp: '620 人', found: '2012-11-30', regno: 'CNPJ 21.543.654/0001-09', cap: 'BRL 3,200万', legal: 'Carlos Eduardo Lima', biz: '农产品与矿产大宗贸易、仓储', cert: '1 类资质认证', upd: '2026-12-15', warn: '股权冻结 · 已降级 C', warnType: 'danger' },
  { id: 'C5', name: 'Delta Components KK', flag: '🇯🇵', country: '日本', ind: '电子元器件', grade: 'A', score: 89, sov: 'AA+', risk: '低 · 可积极合作', emp: '460 人', found: '1998-05-21', regno: '法人番号 7010401098765', cap: 'JPY 5.8亿', legal: 'Tanaka Hiroshi', biz: '精密电子元器件设计与制造', cert: 'ISO/TS 16949', upd: '2026-12-18', warn: '无风险', warnType: 'success' },
  { id: 'C6', name: 'Everest Trading FZE', flag: '🇦🇪', country: '阿联酋', ind: '转口贸易', grade: 'B+', score: 71, sov: 'AA', risk: '较低 · 关注实缴与船期', emp: '180 人', found: '2016-01-12', regno: 'FZE 11422', cap: 'AED 5,000万', legal: 'Ahmed Al Mansoori', biz: '大宗商品转口贸易、供应链服务', cert: '自贸区全牌照', upd: '2026-12-17', warn: '无重大风险', warnType: 'success' },
  { id: 'C7', name: 'Anatolia Metals AS', flag: '🇹🇷', country: '土耳其', ind: '金属加工', grade: 'B', score: 62, sov: 'B+', risk: '适中 · 关注汇率波动', emp: '980 人', found: '2007-06-05', regno: 'MERSIS 0456-0789-12', cap: 'TRY 6.5亿', legal: 'Mehmet Yilmaz', biz: '铜铝加工、金属制品出口', cert: 'CE 认证', upd: '2026-12-16', warn: '汇率敞口建议关注', warnType: 'warning' },
  { id: 'C8', name: 'Andes Mining SAC', flag: '🇵🇪', country: '秘鲁', ind: '矿产开采', grade: 'D', score: 35, sov: 'BBB', risk: '极高 · 建议停止新增敞口', emp: '1,150 人', found: '2014-09-18', regno: 'RUC 20567890123', cap: 'PEN 8,900万', legal: 'Jose Torres', biz: '铜矿开采与选矿、精矿出口', cert: '矿业许可 2 项', upd: '2026-12-14', warn: '高风险 · 停止新增敞口', warnType: 'danger' }
]

export function gradeClass(g) {
  return { AA: 'g-AA', A: 'g-A', 'B+': 'g-Bp', B: 'g-B', 'B-': 'g-Bm', C: 'g-C', D: 'g-D', NR: 'g-NR' }[g] || 'g-NR'
}

// ===== 动态监控 =====
export const EVENTS = [
  { id: 'E1', lvl: '警告', cat: '司法涉诉', t: '控股股东股权冻结（关联传导）', co: 'Sao Paulo Comercio LTDA', time: '12-20 16:18', ticket: 'DP-1220-02',
    chain: [['① 实时采集', '12-20 16:18:02', 'S3 司法数据源 · 巴西法院公告增量捕获 1 条事件 · 原始报文留痕 raw-88213'], ['② 标准化', '12-20 16:18:05', '实体归一：CNPJ → Sao Paulo Comercio LTDA · 涉诉类型映射：股权冻结'], ['③ 动态计算', '12-20 16:18:09', '传导计算：控股股东 51% 持股 → 主体命中；同集团 3 家客商纳入客群提示'], ['④ 阈值比对', '12-20 16:18:11', '命中规则 R-041「控股股东股权冻结」→ 警告档'], ['⑤ 定向推送', '12-20 16:18:15', '短信+OA+邮件 已推送 · 张三 等 4 人 · 频控去重通过'], ['⑥ 处置跟踪', '12-20 16:20', '自动建工单 DP-1220-02 → 已办结：评级 B- → C · 冻结新增额度 30%']] },
  { id: 'E2', lvl: '警告', cat: '合规经营', t: '欧盟制裁关联方命中（间接 8%）', co: 'Muster Maschinenbau GmbH', time: '12-21 09:32', ticket: 'DP-1221-01',
    chain: [['① 实时采集', '12-21 09:32:01', 'S3 管控名单引擎 · 欧盟名单增量捕获 1 条（XX Trading Ltd）'], ['② 标准化', '12-21 09:32:04', '名单实体归一 + 别名匹配（0.97）→ 间接持股路径解析 8%'], ['③ 动态计算', '12-21 09:32:08', '8% < 25% 拦截线 → 标记人工复核；同集团 3 家同步提示'], ['④ 阈值比对', '12-21 09:32:10', '命中规则 R-012「制裁名单命中（含间接 ≥8%）」→ 警告档'], ['⑤ 定向推送', '12-21 09:32:14', '短信+OA+邮件 已推送 · 合规组-王专员 等 3 人'], ['⑥ 处置跟踪', '12-21 09:32', '自动建工单 DP-1221-01 → 处理中（合规组-王专员）']] },
  { id: 'E3', lvl: '关注', cat: '履约风险', t: '商业票据到期提醒（€86万）', co: 'Bharat Steel Works Pvt Ltd', time: '12-21 08:10', ticket: 'DP-1221-03',
    chain: [['① 实时采集', '12-21 08:10:00', 'S5 付款行为库 · 票据台账扫描'], ['② 标准化', '12-21 08:10:03', '到期日标准化 2026-12-25 · 票面 €86万'], ['③ 动态计算', '12-21 08:10:06', '付款指数 42 → 45 · 距到期 4 天'], ['④ 阈值比对', '12-21 08:10:08', '命中规则 R-077「票据到期前 5 天」→ 关注档'], ['⑤ 定向推送', '12-21 08:10:10', '邮件+OA · 风控组'], ['⑥ 处置跟踪', '12-21 08:10', '建工单 DP-1221-03 → 待接手']] },
  { id: 'E4', lvl: '提示', cat: '持续运营', t: '营业执照（NIB）续期完成', co: 'PT Nusantara Logistik', time: '12-19 09:00', ticket: '',
    chain: [['① 实时采集', '12-19 08:58:40', 'S2 全球登记数据 · 印尼 OSS-RBA 增量'], ['② 标准化', '12-19 08:58:44', 'NIB 更新：有效期至 2029-08 · ACTIVE'], ['③ 动态计算', '12-19 08:58:47', '无风险信号 · 同步画像基本素质'], ['④ 阈值比对', '12-19 08:58:48', '命中规则 R-019「证照变更同步」→ 提示档'], ['⑤ 定向推送', '12-19 09:00', '站内聚合 · 每日 9:00 摘要'], ['⑥ 处置跟踪', '—', '提示档不强制建单']] },
  { id: 'E5', lvl: '提示', cat: '基本信息', t: '注册资本金减少 1 次', co: 'PT Nusantara Logistik', time: '12-19 09:00', ticket: '',
    chain: [['① 实时采集', '12-19 08:58:40', 'S2 · 注册资本字段变更捕获'], ['② 标准化', '12-19 08:58:44', 'IDR 900亿 → 860亿 · USD 归一'], ['③ 动态计算', '12-19 08:58:47', '调整项 -2 · 评分 70 → 68'], ['④ 阈值比对', '12-19 08:58:48', '命中规则 R-008「注册资本减少 ≥1 次」→ 提示档'], ['⑤ 定向推送', '12-19 09:00', '邮件已推送'], ['⑥ 处置跟踪', '—', '提示档不强制建单']] },
  { id: 'E7', lvl: '', cat: '纳税风险', t: '欠税公告 1 条（新增）', co: 'Anatolia Metals AS', time: '12-21 10:02', ticket: '',
    chain: [['① 实时采集', '12-21 10:02:11', 'S3 · 土耳其欠税公告增量'], ['② 标准化', '12-21 10:02:14', '金额折 USD 4.2万 · 类型：所得税滞纳'], ['③ 动态计算', '12-21 10:02:17', '准入评分联动 58（复核）· 付款指数 42/100'], ['④ 阈值比对', '12-21 10:02:19', '命中规则 R-052「欠税公告 ≥1 条」→ 默认关注档，待人工分级'], ['⑤ 定向推送', '—', '待分级后按档位推送'], ['⑥ 处置跟踪', '—', '待分级']] },
  { id: 'E8', lvl: '关注', cat: '履约风险', t: '订单交付延迟 12 天（新增）', co: 'Everest Trading FZE', time: '12-21 11:20', ticket: 'DP-1221-05',
    chain: [['① 实时采集', '12-21 11:20:02', '客户交易数据 · 履约事件'], ['② 标准化', '12-21 11:20:05', '延迟天数归一 · 订单 TRD-8812'], ['③ 动态计算', '12-21 11:20:08', '履约记录变更 · 付款指数不变'], ['④ 阈值比对', '12-21 11:20:10', '命中规则 R-080「交付延迟 ≥10 天」→ 关注档'], ['⑤ 定向推送', '12-21 11:20:12', 'OA 已推送 · 交易管理组'], ['⑥ 处置跟踪', '12-21 11:20', '建工单 DP-1221-05 → 待接手']] },
  { id: 'E9', lvl: '提示', cat: '基本信息', t: '主要成员变更（CFO）', co: 'Delta Components KK', time: '12-20 15:00', ticket: '',
    chain: [['① 实时采集', '12-20 15:00:02', 'S2 登记数据 · 日本登记簿增量'], ['② 标准化', '12-20 15:00:05', '董监高字段变更 · CFO 更替'], ['③ 动态计算', '12-20 15:00:08', '治理项记录 · 无扣分'], ['④ 阈值比对', '12-20 15:00:10', '命中规则 R-033「主要成员变更」→ 提示档'], ['⑤ 定向推送', '12-20 15:05', '站内摘要'], ['⑥ 处置跟踪', '—', '提示档不强制建单']] }
]

export const HITS = [
  { rule: 'R-041 控股股东股权冻结', co: 'Sao Paulo Comercio', val: '股权冻结 1 次', th: '≥1 次 → 警告', lvl: '警告', act: '触发重评 + 建单 DP-1220-02' },
  { rule: 'R-012 制裁名单命中（含间接 ≥8%）', co: 'Muster Maschinenbau', val: '间接命中 8%', th: '≥8% → 警告', lvl: '警告', act: '转人工复核 + 建单 DP-1221-01' },
  { rule: 'R-077 票据到期前 5 天', co: 'Bharat Steel Works', val: '距到期 4 天', th: '≤5 天 → 关注', lvl: '关注', act: '邮件提醒 + 建单 DP-1221-03' },
  { rule: 'R-008 注册资本减少 ≥1 次', co: 'PT Nusantara', val: '减少 1 次', th: '≥1 次 → 提示', lvl: '提示', act: '邮件推送 · 评分联动' },
  { rule: 'R-052 欠税公告 ≥1 条', co: 'Anatolia Metals', val: '公告 1 条', th: '≥1 条 → 关注', lvl: '', act: '待人工分级' },
  { rule: 'R-080 交付延迟 ≥10 天', co: 'Everest Trading FZE', val: '延迟 12 天', th: '≥10 天 → 关注', lvl: '关注', act: 'OA 提醒 + 建单 DP-1221-05' },
  { rule: 'R-033 主要成员变更 ≥1 次', co: 'Delta Components KK', val: 'CFO 变更 1 次', th: '≥1 次 → 提示', lvl: '提示', act: '站内摘要推送' }
]

export const PUSHES = [
  { time: '12-20 16:18', ev: 'Sao Paulo 股权冻结（警告）', ch: '短信+OA+邮件', to: '张三 等 4 人', st: '已读' },
  { time: '12-21 09:32', ev: 'Muster 制裁关联方（警告）', ch: '短信+OA+邮件', to: '王专员 等 3 人', st: '未读' },
  { time: '12-21 08:10', ev: 'Bharat 票据到期（关注）', ch: '邮件+OA', to: '风控组', st: '未读' },
  { time: '12-21 11:20', ev: 'Everest 交付延迟（关注）', ch: 'OA', to: '交易管理组', st: '未读' },
  { time: '12-19 09:00', ev: '每日摘要（提示类 8 条）', ch: '站内', to: '全部订阅人', st: '已读' }
]

export const TICKETS = [
  { no: 'DP-1221-01', ev: '欧盟制裁关联方人工复核', co: 'Muster Maschinenbau', owner: '合规组 · 王专员', st: '处理中', res: '—', log: [['12-21 09:32', '警告事件触发 · 自动建单（合规经营）'], ['12-21 10:05', '合规组-王专员 接手'], ['12-21 11:20', '调取股权穿透与名单原始记录（S2/S3）']] },
  { no: 'DP-1220-02', ev: '控股股东股权冻结 · 动态重评', co: 'Sao Paulo Comercio', owner: '风控组 · 张三', st: '已办结', res: '评级 B- → C · 冻结新增额度 30%', log: [['12-20 16:20', '警告事件触发 · 自动建单（司法涉诉）'], ['12-20 16:41', '风控组-张三 接手'], ['12-20 17:05', '触发动态评价模型重评'], ['12-20 17:30', '办结：额度处置完成 · 结果回写事件流']] },
  { no: 'DP-1221-03', ev: '商业票据到期 €86万 提醒', co: 'Bharat Steel Works', owner: '—', st: '待接手', res: '—', log: [['12-21 08:10', '关注事件触发 · 建单（履约风险）']] },
  { no: 'DP-1221-05', ev: '订单交付延迟 12 天', co: 'Everest Trading FZE', owner: '—', st: '待接手', res: '—', log: [['12-21 11:20', '关注事件触发 · 建单（履约风险）']] },
  { no: 'DP-1218-04', ev: '矿区停产 22 天 · 高风险处置', co: 'Andes Mining SAC', owner: '风控组 · 张三', st: '已办结', res: '列入灰名单观察 · 季度复评', log: [['12-18 10:00', '警告事件触发 · 自动建单（持续运营）'], ['12-18 10:22', '风控组-张三 接手'], ['12-18 15:00', '办结：停止新增敞口 · 灰名单入库']] }
]

export const FIELD_OPTIONS = ['注册资本变动次数', '涉诉/冻结事件数', '制裁命中比例', '欠税公告数', '票据到期天数', '逾期付款指数', '经营状态', '主要成员变更次数', '交付延迟天数', '注册资本减少次数']

export const RULES_INIT = [
  { id: 'R-041', cat: '司法涉诉', name: '控股股东股权冻结', field: '涉诉/冻结事件数', op: '≥', val: '1 次', lvl: '警告' },
  { id: 'R-012', cat: '合规经营', name: '制裁名单命中（含间接）', field: '制裁命中比例', op: '≥', val: '8%', lvl: '警告' },
  { id: 'R-052', cat: '纳税风险', name: '欠税公告', field: '欠税公告数', op: '≥', val: '1 条', lvl: '关注' },
  { id: 'R-077', cat: '履约风险', name: '票据到期提醒', field: '票据到期天数', op: '≤', val: '5 天', lvl: '关注' },
  { id: 'R-023', cat: '持续运营', name: '经营状态异常', field: '经营状态', op: '=', val: '非 ACTIVE', lvl: '关注' },
  { id: 'R-008', cat: '基本信息', name: '注册资本减少', field: '注册资本减少次数', op: '≥', val: '1 次', lvl: '提示' },
  { id: 'R-033', cat: '基本信息', name: '主要成员变更', field: '主要成员变更次数', op: '≥', val: '1 次', lvl: '提示' },
  { id: 'R-080', cat: '履约风险', name: '订单交付延迟', field: '交付延迟天数', op: '≥', val: '10 天', lvl: '关注' }
]

export const JOBS = [
  { no: 'JOB-8841', name: 'S4 海关日更', time: '2026-12-21 06:00', dur: '42 分钟', pct: 100, st: '成功', log: ['06:00 触发日更批次', '06:02 抽取 214,882 条贸易记录', '06:31 实体归一（去重 2.1%）', '06:42 入库 DWD · 校验通过率 99.7%'] },
  { no: 'JOB-8840', name: 'S2 登记数据周更', time: '2026-12-21 04:00', dur: '2.1 小时', pct: 100, st: '成功', log: ['04:00 触发周更批次', '04:10 增量拉取 18 国 96,410 条', '05:40 多语标准化 + 实体归一', '06:06 入库 · 通过率 99.2%'] },
  { no: 'JOB-8839', name: 'S3 制裁名单（实时增量）', time: '2026-12-21 09:45', dur: '8 秒', pct: 100, st: '成功', log: ['09:45 名单源增量推送', '09:45 实体归一 + 别名匹配（新增 3 实体）', '09:45 回溯筛查 · 命中 1 条（Muster 关联方）'] },
  { no: 'JOB-8838', name: 'S9 拉美采样校验', time: '2026-12-21 02:00', dur: '12 分钟', pct: 100, st: '成功', log: ['02:00 拉取采样 20 行', '02:08 西语字段解析试算', '02:12 校验完成 · 缺失率 4.1% 达标'] },
  { no: 'JOB-8837', name: 'S5 付款表现周更', time: '2026-12-20 22:00', dur: '—', pct: 0, st: '失败 · 已切备用源', log: ['22:00 触发周更批次', '22:07 主源连接超时（延迟 4h）', '22:09 自动切换备用源', '待验证 · 可重试'] }
]

// ===== AI / MCP =====
export const MCPS = [
  { id: 'ccx_company_profile', name: '企业全貌查询', type: '数据查询', aud: ['银行', '券商', '企业'], st: '已发布', ver: 'v2.3', sla: '99.95% · P99 820ms',
    tools: [['ccx_profile_basic', '工商、股东、主要人员、对外投资、变更记录全维度聚合'], ['ccx_profile_finance', '财务、知产、招投标、行政处罚聚合查询']],
    args: [['id', 'string', '必填', '企业唯一标识：注册号 / LEI / D-U-N-S'], ['country', 'string', '可选', 'ISO 3166 国家码'], ['fields', 'array', '可选', 'basic / finance / legal / ip / bid 子集']],
    req: '{ "tool": "ccx_company_profile", "arguments": { "id": "DE-HRB123456", "fields": ["basic","finance"] } }',
    resp: '{ "content": [{ "type": "text", "text": "Muster Maschinenbau GmbH：B+ / 72，UBO 42.3%，无重大行政处罚" }],\n  "provenance": ["S1","S2"], "confidence": { "grade": 0.93, "ubo": 0.97 } }' },
  { id: 'ccx_risk_signals', name: '风险信号查询', type: '风险筛查', aud: ['银行', '保险', '企业'], st: '已发布', ver: 'v2.1', sla: '99.99% · 实时',
    tools: [['ccx_risk_list', '司法涉诉/失信/限高/经营异常/欠税/舆情 按等级分层返回'], ['ccx_risk_summary', '风险等级汇总与趋势']],
    args: [['id', 'string', '必填', '企业唯一标识'], ['level', 'enum', '可选', '警告 / 关注 / 提示'], ['date_range', 'array', '可选', '事件时间窗']],
    req: '{ "tool": "ccx_risk_signals", "arguments": { "id": "BR-CNPJ21543654", "level": "警告" } }',
    resp: '{ "content": [{ "type": "text", "text": "警告级 1 条：控股股东股权冻结（传导 51%）· 关注级 2 条" }],\n  "provenance": ["S3","司法库"], "confidence": 0.95 }' },
  { id: 'ccx_ownership_tree', name: '关系穿透查询（15层）', type: '关系穿透', aud: ['银行', '券商', '律所'], st: '已发布', ver: 'v3.0', sla: '99.9% · P99 1.2s',
    tools: [['ccx_equity_tree', '股权多层穿透（可达15层）+ UBO 锁定'], ['ccx_relation_paths', '董监高/担保/供应关系路径，识别围标串标与隐性关联']],
    args: [['id', 'string', '必填', '企业唯一标识'], ['depth', 'number', '可选', '默认 2，最大 15'], ['relation_types', 'array', '可选', 'equity / director / guarantee / supply']],
    req: '{ "tool": "ccx_ownership_tree", "arguments": { "id": "DE-HRB123456", "depth": 4 } }',
    resp: '{ "content": [{ "type": "text", "text": "穿透 4 层：Holding AG 100% → 主体 → Asia 100% / Trading 60%；UBO 42.3%" }],\n  "provenance": ["S2"], "confidence": 0.96 }' },
  { id: 'ccx_credit_eval', name: '信用评估查询（五大模型）', type: '模型评估', aud: ['银行', '企业', '政府'], st: '已发布', ver: 'v2.4', sla: '99.9% · P99 1.5s',
    tools: [['ccx_admission_score', '新客准入模型：准入/拒绝/复核三态'], ['ccx_rating_score', '评级模型：AA–D + 依据'], ['ccx_quota_calc', '额度模型：赊销/预付额度区间'], ['ccx_dynamic_rating', '动态评级 / 动态额度']],
    args: [['id', 'string', '必填', '企业唯一标识'], ['model', 'enum', '可选', 'admission / rating / quota / dynamic'], ['trade_type', 'enum', '可选', '赊销 / 预付']],
    req: '{ "tool": "ccx_credit_eval", "arguments": { "id": "DE-HRB123456", "model": "rating" } }',
    resp: '{ "content": [{ "type": "text", "text": "B+ / 72（运营 30/40 · 财务 36/50 · 国家 7/10 · 调整 -1）· ovs-scorecard-2.4" }],\n  "note": "打分由量化模型输出，AI 仅做解读" }' },
  { id: 'ccx_report_gen', name: '报告生成', type: '报告生成', aud: ['银行', '企业', '律所'], st: '已发布', ver: 'v2.2', sla: '30分钟 ~ T+9',
    tools: [['ccx_report_order', '尽调/授信/风控报告下单（批量名单导入）'], ['ccx_report_status', '订单进度与交付回调']],
    args: [['id', 'string', '必填', '企业唯一标识'], ['tier', 'enum', '必填', 'express / standard / premium'], ['callback', 'string', '可选', 'HTTPS 回调地址']],
    req: '{ "tool": "ccx_report_gen", "arguments": { "id": "DE-HRB123456", "tier": "express" } }',
    resp: '{ "content": [{ "type": "text", "text": "订单 TRD-20261221-0019 已创建，预计 38 分钟交付" }] }' },
  { id: 'ccx_batch_compare', name: '批量查询与对比', type: '数据查询', aud: ['企业', '银行', '政府'], st: '已发布', ver: 'v1.8', sla: '99.9% · 异步',
    tools: [['ccx_batch_submit', '一次提交多家企业，返回任务ID'], ['ccx_batch_result', '对比分析、资质筛查、风险排序结果']],
    args: [['ids', 'array', '必填', '企业标识列表（≤500）'], ['sort', 'enum', '可选', 'risk / score / revenue']],
    req: '{ "tool": "ccx_batch_compare", "arguments": { "ids": ["DE-HRB123456","JP-7010401098765"], "sort": "risk" } }',
    resp: '{ "content": [{ "type": "text", "text": "任务 BK-3321 完成：风险排序 Delta(A/89) < Muster(B+/72)；1 家缺 CE 认证" }] }' },
  { id: 'ccx_doc_parse', name: '非结构化文档解析', type: '文档解析', aud: ['银行', '律所', '券商'], st: '灰度', ver: 'v1.2', sla: '99.5% · 异步',
    tools: [['ccx_doc_extract', '财报/审计/裁判文书/行政处罚要点抽取'], ['ccx_doc_anomaly', '异常科目与风险句定位（可回链原件）']],
    args: [['file_id', 'string', '必填', '上传文档标识'], ['doc_type', 'enum', '可选', 'finance / audit / judgment / penalty']],
    req: '{ "tool": "ccx_doc_parse", "arguments": { "file_id": "DOC-88213", "doc_type": "audit" } }',
    resp: '{ "content": [{ "type": "text", "text": "抽取要点 14 条；异常：存货周转异常下降 31%（原文 P.12）" }],\n  "confidence": 0.88, "need_review": false }' },
  { id: 'ccx_sanctions_screen', name: '制裁与出口管制筛查', type: '风险筛查', aud: ['银行', '律所', '企业'], st: '已发布', ver: 'v4.1', sla: '99.99% · 实时',
    tools: [['ccx_sanc_entity', '10+ 组织名单实体筛查（别名模糊匹配）'], ['ccx_sanc_indirect', '间接控股穿透识别（逐层相乘）']],
    args: [['entity', 'string', '必填', '待筛查实体'], ['lists', 'array', '可选', 'OFAC / EU / UN / UK / JP / DFAT / SECO']],
    req: '{ "tool": "ccx_sanctions_screen", "arguments": { "entity": "Muster Trading GmbH", "lists": ["EU","OFAC"] } }',
    resp: '{ "content": [{ "type": "text", "text": "命中欧盟综合名单 1 条（2026-09-12），匹配度 0.97；建议人工复核" }], "provenance": ["S3"] }' },
  { id: 'ccx_customs_trade', name: '海关贸易核验', type: '数据查询', aud: ['企业', '银行', '政府'], st: '已发布', ver: 'v2.0', sla: '99.9% · 分页',
    tools: [['ccx_trade_records', '50 亿条海关记录：HS/路线/金额/对手'], ['ccx_trade_verify', '贸易真实性核验与竞对贸易监测']],
    args: [['id', 'string', '必填', '企业唯一标识'], ['hs_code', 'string', '可选', 'HS 编码前缀'], ['date_range', 'array', '可选', '起止月份']],
    req: '{ "tool": "ccx_customs_trade", "arguments": { "id": "DE-HRB123456", "hs_code": "8462" } }',
    resp: '{ "content": [{ "type": "text", "text": "近 12 月 214 条 · 自华进口占比 41% · 最大单笔 USD 2.34M" }], "provenance": ["S4"] }' },
  { id: 'ccx_monitor_events', name: '动态监控事件订阅', type: '数据查询', aud: ['企业', '银行', '保险'], st: '已发布', ver: 'v2.2', sla: '推送 ≤5 分钟',
    tools: [['ccx_monitor_subscribe', '按企业/事件类别/等级订阅'], ['ccx_monitor_push', 'Webhook 事件推送与频控去重']],
    args: [['ids', 'array', '必填', '监控企业列表'], ['events', 'array', '可选', '五大事件类过滤'], ['levels', 'array', '可选', '警告/关注/提示']],
    req: '{ "tool": "ccx_monitor_events", "arguments": { "ids": ["DE-HRB123456"], "levels": ["警告"] } }',
    resp: '{ "content": [{ "type": "text", "text": "订阅生效：2 家企业 · 警告级事件 ≤5 分钟推送（24h 去重）" }] }' }
]

export const AGENTS = [
  { i: '📄', n: '征信报告解读', d: '解读三档报告结论、评级调整原因与额度建议依据', s: '报告交付后解读', faq: [['额度', '建议额度 €120–180 万（ovs-quota-2.1），含 20% 安全边际。依据：偿债能力行业分位 72–78%、付款表现 18/100、国别系数 AAA。'], ['评级', 'B+ / 72：运营实力 30/40（成立39年·治理稳定）、财务 36/50、国家信用 7/10、调整项 -1（制裁关联方）。'], ['依据', '每个维度得分可下钻至子指标，全部可溯源（S1 登记簿 / S2 股权 / S3 名单）。']] },
  { i: '🛡️', n: '反欺诈核验', d: '身份/证照/贸易真实性交叉核验，识别包装企业与虚假贸易', s: '准入与放款前核验', faq: [['核验', '核验路径：证照真伪 → 地址 GPS 比对 → 影像取证 → 海关贸易对手验证。当前主体 4 项全部通过。'], ['虚假贸易', '识别特征：对手方无海关往来、HS 品类突变、地址聚集。近 12 月未发现异常。'], ['包装', '包装企业特征：注册时间短+注册资本小+员工少+无实缴。当前主体成立 39 年，不命中。']] },
  { i: '💰', n: '还款能力评估', d: '基于财务与付款表现的偿债与现金流评估', s: '授信审批', faq: [['偿债', '流动比率 1.6（行业分位 78%）、资产负债率 52%、逾期付款指数 18/100（低风险）。'], ['现金流', '经营现金流 / 短期债务 0.85，覆盖能力良好；建议账期 ≤60 天。'], ['评估', '还款能力评级：较强（B+）。模型 ovs-repay-1.6，置信度 82%。']] },
  { i: '📡', n: '贷中动态监控', d: '存续期风险巡检、预警解读与额度调整建议', s: '贷后管理', faq: [['预警', '本周事件 17 起：警告 3 · 关注 6 · 提示 8；最高级为 Sao Paulo 股权冻结（已重评 C）。'], ['调整', '触发入模事件后自动重算：B- → C 时建议冻结新增额度 30%。'], ['监控', '监控对象 1,842 家 · 7×24 巡检 · 198 条规则。']] },
  { i: '🔍', n: '供应商准入筛查', d: '证照 / 经营异常 / 失信 / 制裁一键准入核查', s: '采购与供应链', faq: [['筛查', 'Everest Trading FZE：证照 ✓ · 无异常 · 无失信 · 制裁未命中 → 准入评分 78（准入）。'], ['准入', '准入三态：≥70 准入 / 50–70 复核 / <50 拒绝。Andes Mining 31 分 → 拒绝（灰名单联动）。'], ['报告', '核心供应商建议综合信用报告（1–3 工作日）；重点交易用调查报告（4–7 工作日）。']] },
  { i: '🕸️', n: '股权关系穿透', d: '股权/担保/供应关系多层穿透（可达15层）', s: '关联排查 · 尽调', faq: [['穿透', '当前主体穿透 4 层：Holding AG 100% → 主体 → Asia 100% / Trading 60%；UBO Dr. H. Muster 42.3%。'], ['传导', '制裁传导：Muster Trading GmbH（欧盟名单）→ 60% 关联 → 间接 8% < 25% → 转人工复核。'], ['串标', '六维围标串标识别：股权链/董监高/担保/供应/历史投标/地址聚集，≥2 维命中即预警。']] },
  { i: '📰', n: '舆情风险解读', d: '负面舆情分级、影响评估与时间轴梳理', s: '风险研究', faq: [['舆情', '近期舆情 5 条：2 中性 · 2 利好 · 1 关注级（欧盟机床关税评估，或影响毛利 2–3pct）。'], ['分级', '按影响面 × 时效分级：警告 / 关注 / 提示；每条附信源与原文链接。']] },
  { i: '📊', n: '财务报表解析', d: '财报要点抽取与异常科目定位', s: '财务分析', faq: [['解析', '支持财报/审计报告/裁判文书/行政处罚 PDF：要点抽取 + 异常定位（可回链原文页）。'], ['异常', '示例：审计报告存货周转异常下降 31% → 定位原文 P.12，标记 NEED_REVIEW 供人工确认。']] },
  { i: '🚢', n: '海关贸易核验', d: '50 亿条海关记录验证交易对手与贸易真实性', s: '贸易风控', faq: [['核验', '近 12 月记录 214 条 · 自华进口占比 41% · 主要伙伴 中国/美/波。'], ['对手', '交易对手验证：深圳XX精密往来真实连续；宁波XX传动 近 3 月频次下降 40%（提示）。'], ['监测', '竞对贸易监测：HS 8462 品类对手流向变化可订阅推送。']] },
  { i: '🌍', n: '制裁合规筛查', d: '10+ 组织名单 + 间接控股穿透识别', s: '合规与 KYC', faq: [['筛查', '当前主体：OFAC / UN / UK / JP 未命中；欧盟关联方间接命中 8%（<25%）→ 人工复核。'], ['名单', '覆盖 OFAC、欧盟、英国、日本、联合国、澳洲 DFAT、瑞士 SECO 等 10+ 组织，实时更新。'], ['穿透', '间接持股逐层相乘：≥25% 强制拦截，<25% 转人工复核，全部留痕。']] },
  { i: '🗺️', n: '国别风险顾问', d: '主权信用、国家数据透明度与国别风险解读', s: '海外扩展', faq: [['国别', '德国主权 AAA · 透明度高（14 维）；巴西 BB · 透明度中；土耳其 B+（波动）。'], ['透明度', '透明度指数覆盖财务 / 实际控制人 / 司法涉诉等 14 项核心维度，影响数据可信度与覆盖率。']] },
  { i: '🧮', n: '授信额度测算', d: '赊销 / 预付额度模型测算与依据解读', s: '授信审批', faq: [['测算', 'Muster：赊销额度建议 €120–180 万（B+ 档）；Everest：USD 40–60 万；D 级暂停授信。'], ['策略', '评级 × 额度 × 结算方式组合：B+ → 账期 30–60 天 + 标准额度；C → 现款现货。']] },
  { i: '⚖️', n: '司法涉诉追踪', d: '涉诉 / 被执行 / 限高案件追踪与影响评估', s: '风险监控', faq: [['涉诉', '当前主体无重大涉诉；关联客群 1 起：Sao Paulo 控股股东股权冻结（传导 51%）→ 重评 C。'], ['执行', '失信被执行与限高实时监控，命中即警告级事件并强制建处置工单。']] },
  { i: '🏗️', n: '招投标风险排查', d: '围标串标六维识别与投标对手分析', s: '招投标支持', faq: [['排查', '六维：股权链/董监高/担保/供应关系/历史投标聚集/地址聚集。示例项目 5 家投标人中 2 家命中 2 维 → 已预警。'], ['对手', '投标对手画像：历史中标记录、涉诉、履约表现一键聚合。']] }
]

// ===== 数据接入 =====
export const SRCS = [
  { id: 'S1', name: '国内企业全景库', cat: '自有', cov: '中国', fields: 312, freq: '实时', q: 98, st: '已上线' },
  { id: 'S2', name: '全球企业登记数据', cat: '海外', cov: '200+ 国', fields: 186, freq: '月度', q: 91, st: '已上线' },
  { id: 'S3', name: '全球管控名单（10+组织）', cat: '海外', cov: '全球', fields: 44, freq: '实时', q: 99, st: '已上线' },
  { id: 'S4', name: '海关进出口明细', cat: '海外', cov: '200+ 国', fields: 58, freq: '日更', q: 94, st: '已上线' },
  { id: 'S5', name: '付款表现 / 逾期指数', cat: '第三方', cov: '62 国', fields: 36, freq: '周更', q: 89, st: '⚠ 延迟' },
  { id: 'S6', name: '发票 / 税务授权采集', cat: '第三方', cov: '中国', fields: 41, freq: '日更', q: 96, st: '已上线' },
  { id: 'S7', name: '风险舆情聚合', cat: '自有', cov: '200+ 国', fields: 22, freq: '小时级', q: 92, st: '已上线' },
  { id: 'S8', name: '全球专利与知识产权', cat: '第三方', cov: '105 国', fields: 18, freq: '月度', q: 93, st: '已上线' },
  { id: 'S9', name: '拉美商业登记数据', cat: '海外', cov: '8 国', fields: 187, freq: '月度', q: '—', st: '接入中' }
]

export const SRC_MAPS = {
  S1: [['company_name', '企业名称', '中文规范化', 'company_name_en'], ['found_date', '成立日期', 'ISO 8601 解析', 'establish_date'], ['reg_capital', '注册资本（CNY）', '汇率折算 USD（FM-007）', 'reg_capital_usd'], ['shareholder_pct', '持股比例', '逐层相乘加总', 'ultimate_bo_pct']],
  S2: [['legal_name', '法定名称', '英文规范化', 'company_name_en'], ['employee_band', '员工规模', '统一 7 档枚举', 'employee_band'], ['ownership_chain', '持股链', '逐层解析 · 循环剔除', 'ultimate_bo_name'], ['status', '经营状态', '多语枚举映射', 'status']],
  S9: [['razon_social', '企业名称（西语）', '西语译名 + 规范化', 'company_name'], ['ruc', '税号/注册号', '直接映射', 'reg_no'], ['capital_social', '注册资本（PEN）', '原币 → USD 折算', 'reg_capital_usd'], ['estado', '经营状态', '5 档枚举映射', 'status']]
}

// ===== 数据字典 / 指标 =====
export const DICT_FIELDS = [
  ['company_name_en', '企业英文名', 'string', 'S1 官方登记簿', '月度', '公开'],
  ['revenue_fy_usd', '营业收入（财年USD）', 'decimal', 'S1 财务折算', '年度', '公开'],
  ['ultimate_bo_name', '最终受益人', 'string', 'S2 股权穿透', '月度', '敏感'],
  ['sanction_hit', '制裁命中标识', 'enum', 'S3 制裁名单', '实时', '敏感'],
  ['credit_score', '信用评分', 'int', '模型层打分卡', '事件', '内部'],
  ['hs_code', 'HS编码', 'string', 'S4 海关数据', '交易级', '公开'],
  ['payment_index', '逾期付款指数', 'int', 'S5 付款表现', '季度', '公开'],
  ['country_risk', '国别风险等级', 'enum', '主权评级+透明度', '月度', '公开'],
  ['reg_capital_usd', '注册资本（USD）', 'decimal', 'S1/S2 双源折算', '事件', '公开'],
  ['employee_band', '员工规模档位', 'enum', 'S2 登记数据', '季度', '公开']
]

export const TRACE = {
  'S1 官方登记簿': ['S1 德国商业登记簿（Handelsregister）', 'company_name', '英文规范化 + 中译名对照 v3.1', '数据治理-李工 · 月更', '官方公开授权 ✓'],
  'S1 财务折算': ['S1 财务报表集', 'Revenue_FY (LCY)', '财年对齐 + 月末汇率折 USD（FM-012）', '指标组-王工 · v2.4', '公开披露数据 ✓'],
  'S2 股权穿透': ['S2 全球股权库', 'Shareholder_Pct（逐层）', '逐层相乘加总 → ≥25% 披露 → 穿透自然人', '数据治理-陈工', '出境路径 SCC 已备案 ✓'],
  'S2 全球登记数据': ['S2 全球登记数据库', 'Certifications / Legal_Records', '按主体归集 · 去重合并', '数据治理-陈工', '公开授权 ✓'],
  'S3 制裁名单': ['S3 管控名单聚合引擎', 'List_Entity_Name（10+组织）', '实体归一 → 别名匹配 → 命中分级', '风控合规组', '用途限定 · 留痕12个月'],
  '模型层打分卡': ['标签化数据资产', '1200+ 指标入模 318', '白盒打分卡 ovs-scorecard-2.4', '模型部门', 'AA–D 评级 + 建议额度'],
  'S4 海关数据': ['S4 海关贸易库', 'HS_Code_Description', '2022版HS映射 + 品类归一', '数据组-赵工', '各国海关官方授权 ✓'],
  'S5 付款表现': ['S5 付款行为库', 'Payment_Events', '12月滚动 → 逾期指数 0–100', '数据组-赵工', '⚠ 延迟4h告警处理中'],
  '主权评级+透明度': ['中诚信国际主权评级 + 透明度指数', '14 项核心维度', '国别风险五档映射', '研究院', '持牌评级机构发布 ✓'],
  'S1/S2 双源折算': ['S1 + S2 登记数据', 'Reg_Capital (LCY)', '原币 → USD 按登记日汇率（FM-007）', '数据治理-李工', '双源冲突裁决记录归档'],
  'S2 登记数据': ['S2 全球登记数据', 'Employee_Count_Raw', '统一 7 档枚举', '数据治理-陈工', '公开授权 ✓']
}

export const IND_LG = {
  establish_year: { name: '成立年限（establish_year）', chain: [
    { t: '数据源', n: 'S1 官方登记簿', d: '原始字段 found_date · 德国商业登记簿' },
    { t: '清洗标准化', n: '日期解析与规范化', d: '西文日期 → ISO 8601 · 缺失率 <2% · 规则 CL-001' },
    { t: '衍生指标', n: '成立年限计算与分箱', d: '分箱 [0,3)/[3,10)/[10,20)/[20+] · 单调验证 ✓' },
    { t: '标签打标', n: '基础项标签', d: '标签：企业基础情况-成立年限档位' },
    { t: '入模评分', n: '评分卡 ovs-scorecard-2.4', d: '运营实力-基本素质维度' },
    { t: '产品输出', n: '评级 / 画像 / API / AI', d: '下游：信用报告、全景画像、API、AI 引用' }],
    down: '该指标异常将影响：综合评分与评级、建议额度、画像得分。责任人：数据治理-李四' },
  revenue_fy_usd: { name: '营业收入（revenue_fy_usd）', chain: [
    { t: '数据源', n: 'S1 财务报表集', d: 'Revenue_FY (LCY) · 原币 + 财年口径' },
    { t: '清洗标准化', n: '口径归一', d: '财年对齐自然年 + 月末汇率折 USD（FM-012）' },
    { t: '衍生指标', n: '收入规模行业分位', d: '营收 / 行业中位数 → 分位 62%（Muster）' },
    { t: '标签打标', n: '财务标签', d: '标签：财务规模档位 · 与违约单调 ✓' },
    { t: '入模评分', n: '评分卡 ovs-scorecard-2.4', d: '财务表现-财务规模维度' },
    { t: '产品输出', n: '评级 / 报告 / API / AI', d: '下游：报告财务章节、API、AI 引用' }],
    down: '该指标异常将影响：财务表现得分、额度测算基数。责任人：指标组-王五' },
  sanction_hit: { name: '制裁命中（sanction_hit）', chain: [
    { t: '数据源', n: 'S3 管控名单聚合引擎', d: '10+ 组织原始名单：OFAC / EU / UN / UK / JP…' },
    { t: '清洗标准化', n: '实体归一', d: '归一 + 别名模糊匹配（阈值 0.9）' },
    { t: '衍生指标', n: '命中分级', d: '直接命中 / 间接传导（逐层相乘 ≥25% 强制）' },
    { t: '标签打标', n: '调整项-风险标签', d: '标签：制裁风险 · 强风险项' },
    { t: '入模评分', n: '评分卡 + NR 触发器', d: '调整项风险扣减（Muster -1）' },
    { t: '产品输出', n: '筛查 API / 监控 / AI', d: '下游：制裁筛查 API、监控推送、AI 引用 · 留痕 12 个月' }],
    down: '该指标异常将影响：合规准入判定、评级调整项、监控预警。责任人：风控合规组' },
  payment_index: { name: '逾期付款指数（payment_index）', chain: [
    { t: '数据源', n: 'S5 付款行为库', d: 'Payment_Events · 62 国付款事件' },
    { t: '清洗标准化', n: '事件去重与归一', d: '同交易多事件合并 · 币种归一 USD' },
    { t: '衍生指标', n: '12 个月滚动聚合', d: '逾期次数/金额加权 → 指数 0–100' },
    { t: '标签打标', n: '交易标签', d: '标签：付款表现档位 · 单调 ✓' },
    { t: '入模评分', n: '评分卡 + 额度模型', d: '财务维度 + 额度付款因子（ovs-quota-2.1）' },
    { t: '产品输出', n: '额度 / 监控 / 报告', d: '下游：建议额度、履约监控、增值报告' }],
    down: '该指标异常将影响：偿债评分、额度测算、履约预警。责任人：数据组-赵六' },
  credit_score: { name: '信用评分（credit_score）', chain: [
    { t: '数据源', n: '标签化数据资产', d: '基础 / 调整 / 交易三类标签 · 入模 318' },
    { t: '模型加工', n: '白盒打分卡', d: 'ovs-scorecard-2.4 · 百万样本验证' },
    { t: '模型输出', n: '评分与等级', d: '0–100 → AA–D / NR（Muster 72 / B+）' },
    { t: '可解释层', n: '维度得分下钻', d: '运营 / 财务 / 国家信用 / 调整项' },
    { t: '反哺联动', n: '动态评价模型', d: '监控入模事件 → 触发重评（B- → C）' },
    { t: '产品输出', n: '全产品线', d: '下游：画像、报告、额度、监控、API、AI' }],
    down: '评分是全产品线核心输出，上游指标异常在此汇聚。责任人：模型部门' }
}

export const LG_NODES = [
  ['数据源 S1–S9', '三类数据源 · 多语原文 · 留痕', '下游：合规清洗'],
  ['合规校验 + 清洗', '去重 3.2% · 枚举标准化 · 标准宽表', '上游：源表 · 下游：指标'],
  ['衍生指标计算', '42 项衍生指标 · 落库版本化 v2.4', '上游：宽表 · 下游：标签'],
  ['标签体系', '基础/调整/交易 · 1200+ 指标', '上游：宽表+衍生 · 下游：评分卡'],
  ['评分卡 / 画像', '白盒打分卡 ovs-scorecard-2.4 · AA–D', '上游：标签 · 下游：产品'],
  ['产品输出', '报告 / API / 监控 / MCP·AI · 全字段溯源', '上游：评分卡+画像']
]

// ===== 数据质量 =====
export const QALERTS_INIT = [
  { id: 'QA-1221-01', lvl: '高', desc: 'S5 付款表现源延迟 4h（影响逾期指数更新）', owner: '—', st: '待认领' },
  { id: 'QA-1221-02', lvl: '中', desc: 'revenue_fy_usd 等 6 字段空值率超阈值（南美源 · 最高 4.1%）', owner: '—', st: '待认领' },
  { id: 'QA-1220-03', lvl: '中', desc: 'S2 德国登记簿枚举新增 3 类（字典待扩）', owner: '指标组-王工', st: '处理中' },
  { id: 'QA-1219-04', lvl: '低', desc: 'HS 编码 2027 版切换预通知', owner: '数据组-赵工', st: '已闭环' }
]

// ===== 数据服务 =====
export const SVCS = [
  { name: '企业全景查询', type: 'API', proto: 'REST / MCP', sla: '99.95% · P99 820ms', calls: '62.1万', st: '已发布', dep: '12 个客户在用' },
  { name: '制裁筛查', type: 'API', proto: 'REST / MCP', sla: '99.99% · 实时', calls: '28.4万', st: '已发布', dep: '9 个客户在用' },
  { name: '海关贸易明细', type: 'API', proto: 'REST', sla: '99.9% · 分页游标', calls: '18.6万', st: '已发布', dep: '7 个客户在用' },
  { name: '动态监控事件订阅', type: '订阅', proto: 'Webhook / 站内', sla: '事件推送 ≤5 分钟', calls: '9.8万', st: '已发布', dep: '5 个客户在用' },
  { name: '三档报告出件', type: '报告', proto: '订单制', sla: '30分钟 ~ T+9', calls: '3,216 份', st: '已发布', dep: '全量客户' },
  { name: '国别风险指数', type: 'API', proto: 'REST', sla: '—', calls: '0.2万', st: '灰度中', dep: '3 家灰度客户' }
]

export const GOVALERTS = [
  { t: '12-20 23:40', d: 'S5 付款表现源延迟 4h（P2）', s: '已切备用源 · 复盘 12-22', done: true },
  { t: '12-18 14:05', d: '机构子账号越权尝试调用（P3）', s: '已拦截 · 权限收紧并通知管理员', done: true },
  { t: '12-21 10:30', d: '某机构 API 调用接近日配额 95%（P3）', s: '', done: false }
]

// ===== 客户交易 =====
export const PIERCE = [
  ['Muster Maschinenbau GmbH', '集团识别：Muster Holding AG 集团 · 母公司 1 + 子公司 2，合并授信敞口 €320万<br>实际控制人：Dr. Heinrich Muster · 42.3% · 穿透 2 层至自然人'],
  ['Delta Components KK', '实际控制人：Tanaka Kei（61.2%）；受益人穿透 2 层至自然人 · 三井集团关联担保 +2'],
  ['Everest Trading FZE', 'UBO：Ahmed Al Mansoori 38.4%；母公司迪拜控股担保增信 +1'],
  ['PT Nusantara Logistik', '地方国资参股 12% · 增信项 +2 · 集团归组：无'],
  ['Sao Paulo Comercio LTDA', '控股股东股权冻结传导：集团客户识别命中，建议压缩敞口 · 同集团客商 3 家同步提示'],
  ['Andes Mining SAC', '已列灰名单：矿区停产 + 债务重组，季度复评（下次 2027-03-18）']
]

export const LISTS_INIT = [
  { co: 'Muster Trading GmbH', type: '黑名单', why: '欧盟制裁名单命中（实体级）', date: '2026-09-12', st: '生效中 · 禁止交易' },
  { co: 'Andes Mining SAC', type: '灰名单', why: '评级 D · 停产 22 天 · 债务重组', date: '2026-12-18', st: '生效中 · 停止新增敞口' },
  { co: 'PT Sinar Abadi', type: '白名单', why: '5 年零违约 · 战略供应商', date: '2026-06-01', st: '生效中 · 免现场核验' },
  { co: 'PT Bumi Raya', type: '黑名单', why: '2025 年违约 ¥96万 · 追偿中', date: '2025-11-02', st: '生效中 · 坏账复盘完成' }
]

export const ADM_INIT = [
  { no: 'ADM-20261220-07', co: 'Everest Trading FZE', type: '核心供应商', score: 78, st: '准入', note: '常规合作 · 建议账期 30 天' },
  { no: 'ADM-20261220-06', co: 'Anatolia Metals AS', type: '一般客商', score: 58, st: '复核', note: '汇率敞口 · 转人工复核 + 补充担保' },
  { no: 'ADM-20261219-05', co: 'Andes Mining SAC', type: '一般客商', score: 31, st: '拒绝', note: '灰名单在列 · 黑名单联动拦截' }
]

export const FIELD_CHECKS = [
  { no: 'FC-20261215-03', co: 'Anatolia Metals AS', surveyor: '调研员-穆罕默德', gps: '偏差 120m · 已标记复核', img: '24 张 · 厂区/产线/仓库存证', st: '复核中', staff: '41%' },
  { no: 'FC-20261210-02', co: 'PT Nusantara Logistik', surveyor: '调研员-陈明', gps: '偏差 8m · 通过', img: '18 张 · 仓库/车队存证', st: '已完成 · 结论：正常运营', staff: '82%' },
  { no: 'FC-20261205-01', co: 'Everest Trading FZE', surveyor: '调研员-Ali Hassan', gps: '偏差 15m · 通过', img: '21 张 · 办公/仓库存证', st: '已完成 · 结论：实缴与开工正常', staff: '76%' }
]

export const BID_CHECKS = [
  { proj: '某钢厂 EPC 总包招标', n: 5, hit: '2 家命中 2 维（股权链 ✓ + 历史投标聚集 ✓）', st: '已预警', dims: [1, 0, 0, 0, 1, 0] },
  { proj: '东南亚港口设备采购', n: 7, hit: '六维均未命中', st: '通过', dims: [0, 0, 0, 0, 0, 0] },
  { proj: '中东炼化备件框架采购', n: 4, hit: '1 家命中 1 维（地址聚集）', st: '通过 · 观察', dims: [0, 0, 0, 0, 0, 1] }
]

export const RATINGS_INIT = [
  { co: 'Muster Maschinenbau GmbH', score: 72, grade: 'B+', model: 'ovs-scorecard-2.4', re: '2026-12-01', basis: '运营 30/40 · 财务 36/50 · 国家 7/10 · 调整 -1' },
  { co: 'Delta Components KK', score: 89, grade: 'A', model: 'ovs-scorecard-2.4', re: '2026-12-10', basis: '运营 36/40 · 财务 42/50 · 国家 9/10 · 调整 +2' },
  { co: 'Everest Trading FZE', score: 71, grade: 'B+', model: 'ovs-scorecard-2.4', re: '2026-12-08', basis: '运营 29/40 · 财务 34/50 · 国家 8/10 · 调整 0' },
  { co: 'Sao Paulo Comercio LTDA', score: 44, grade: 'C', model: '动态重评 v2.4', re: '2026-12-20', basis: '股权冻结传导 · 动态重评 B- → C' },
  { co: 'Anatolia Metals AS', score: 62, grade: 'B', model: 'ovs-scorecard-2.4', re: '2026-12-16', basis: '里拉敞口 -1 · 出口信用保险 +1' },
  { co: 'Andes Mining SAC', score: 35, grade: 'D', model: 'ovs-scorecard-2.4', re: '2026-12-14', basis: '停产 22 天 -2 · 债务重组 -2 · 预付款 +2' }
]

export const CREDIT_POLICIES = [
  { grade: 'AA / A', settle: '账期 60–90 天', quota: '满额度 · 可上浮 20%', guar: '免担保' },
  { grade: 'B+', settle: '账期 30–60 天', quota: '标准额度（含 20% 安全边际）', guar: '免担保 / 应收账款保险' },
  { grade: 'B / B-', settle: '账期 ≤30 天', quota: '标准额度 × 0.7', guar: '母公司担保或信用证' },
  { grade: 'C', settle: '现款现货', quota: '额度冻结 · 逐单审批', guar: '全额担保 / 预付' },
  { grade: 'D / NR', settle: '预付款 / 停止合作', quota: '停止新增敞口 · 压降存量', guar: '—（列入黑/灰名单）' }
]

export const IND_MODELS = [
  { ind: '钢铁 / 化工 / 冶金 / 工业', dims: '产能利用率 · 环保处罚 · 大宗周期敞口', ver: 'v1.3', gray: '已发布' },
  { ind: '科技型', dims: '研发投入占比 · 专利质量 · 客户集中度', ver: 'v1.1', gray: '已发布' },
  { ind: '贸易型', dims: '贸易真实性 · 汇率敞口 · 存货周转', ver: 'v1.2', gray: '灰度中' }
]

export const MON_OBJS = [
  { co: 'Sao Paulo Comercio LTDA', type: '客商', ev: '控股股东股权冻结（警告）', rate: 'C（动态重评）', sug: '冻结新增额度 30% · 现款现货', act: '待执行' },
  { co: 'Muster Maschinenbau GmbH', type: '客商', ev: '制裁关联方人工复核中', rate: 'B+（维持）', sug: '维持额度 · 完成复核后解除观察', act: '观察中' },
  { co: 'Anatolia Metals AS', type: '供应商', ev: '欠税公告 1 条（关注）', rate: 'B（维持）', sug: '预付额度 ×0.7 · 补充担保', act: '待执行' },
  { co: 'Everest Trading FZE', type: '客商', ev: '交付延迟 12 天（关注）', rate: 'B+（维持）', sug: '维持 USD 40–60 万额度 · 关注履约', act: '观察中' },
  { co: 'Andes Mining SAC', type: '客商', ev: '停产 22 天 · 债务重组（警告）', rate: 'D（维持）', sug: '停止新增敞口 · 压降存量', act: '已执行' }
]

export const SPREADS = [
  { path: 'Sao Paulo 控股股东（冻结）→ 51% 持股 → 主体', lvl: '警告', impact: '主体重评 C · 客群 3 家同步提示' },
  { path: 'Anatolia Metals → 新增对外担保 → 同担保圈 2 家供应商', lvl: '关注', impact: '或有负债占净资产 18% · 纳入观察' }
]

export const RE_EVALS = [
  { co: 'Sao Paulo Comercio', from: 'B-', to: 'C', ev: '控股股东股权冻结（传导）', time: '12-20 17:05' },
  { co: 'Andes Mining SAC', from: 'C', to: 'D', ev: '矿区停产 + 债务重组', time: '12-18 15:00' },
  { co: 'PT Nusantara Logistik', from: 'B+', to: 'B', ev: '注册资本减少 1 次', time: '12-19 09:00' }
]

export const COLLS_INIT = [
  { co: 'Sao Paulo Comercio', amt: '¥128万 · 45天', prob: 42, pri: 'P1 · 上门+法务备', st: '待催收' },
  { co: 'Everest Trading FZE', amt: '¥86万 · 12天', prob: 88, pri: 'P3 · 电话提醒', st: '待催收' },
  { co: 'Anatolia Metals AS', amt: '¥54万 · 67天', prob: 55, pri: 'P2 · 停止赊销', st: '催收中' }
]

export const TRADE_ORDERS_INIT = [
  { no: 'TRD-20261221-0018', time: '12-21 09:40', prod: '海外速达报告', co: 'PT Nusantara Logistik', amt: '¥680', pay: '账户余额', st: '已交付' },
  { no: 'TRD-20261221-0017', time: '12-21 09:05', prod: 'API 标准化数据服务', co: '——（按量计费）', amt: '¥8,412', pay: '套餐抵扣', st: '已出账' },
  { no: 'TRD-20261220-0016', time: '12-20 16:22', prod: '海外增值报告', co: 'Sao Paulo Comercio LTDA', amt: '¥8,800', pay: '对公转账', st: '分析师终审中' },
  { no: 'TRD-20261220-0015', time: '12-20 10:31', prod: '海外标准报告', co: 'Bharat Steel Works Pvt Ltd', amt: '¥2,800', pay: '对公转账', st: '调研中 · 3/7 天' },
  { no: 'TRD-20261218-0014', time: '12-18 14:03', prod: '动态监控服务（年）', co: 'Delta Components KK', amt: '¥1,880', pay: '账户余额', st: '生效中' }
]

export const SANCTASKS = [
  { co: 'Everest Trading FZE', lists: 'OFAC / EU / UN / UK / JP', res: '未命中', note: '间接穿透 3 层均未命中' },
  { co: 'Muster Maschinenbau GmbH', lists: 'EU / OFAC', res: '欧盟关联方间接命中 8%', note: '<25% 转人工复核（DP-1221-01）' },
  { co: 'Andes Mining SAC', lists: 'OFAC / EU / UN / 世界银行', res: '未命中', note: '世界银行失信承包商名单未命中' }
]

export const OFIELDS = [
  { no: 'OF-20261218-04', co: 'Andes Mining SAC', ctry: '🇵🇪 秘鲁', scope: '矿区资产盘点（土地/设备/存货）', st: '复核中' },
  { no: 'OF-20261210-03', co: 'Everest Trading FZE', ctry: '🇦🇪 阿联酋', scope: '自贸区仓储资产核查', st: '已完成 · 资产与申报一致' },
  { no: 'OF-20261205-02', co: 'Sao Paulo Comercio', ctry: '🇧🇷 巴西', scope: '仓库与库存实地盘点', st: '已完成 · 存货账实差异 6% 已标记' }
]

export const FLOWS = [
  { no: 'TRD-20261221-0018', prod: '速达报告', node: '⑤ 交付归档 ✓', sla: '38 分钟 / ≤50 分钟', qc: '质检通过', steps: [['09:40', '订单受理'], ['09:41', '数据归集（S1/S2/S3 实时）'], ['09:52', '报告生成'], ['10:18', '质检通过 · 交付']] },
  { no: 'TRD-20261220-0016', prod: '增值报告', node: '④ 分析师终审中', sla: 'D+1 / T+7~9', qc: '待终审 · 双签出件', steps: [['16:22', '订单受理'], ['16:30', '分析师团队接单'], ['18:00', '数据与舆情深读完成'], ['当前', '分析师终审中']] },
  { no: 'TRD-20261220-0015', prod: '标准报告', node: '③ 调研 / 数据归集中', sla: 'D+1 / T+1~3', qc: '待质检', steps: [['10:31', '订单受理'], ['11:00', '调研员接单'], ['12-21 09:00', '数据归集完成'], ['当前', '调研中 3/7 天']] },
  { no: 'TRD-20261219-0013', prod: '调查报告', node: '④ 质检退回重做', sla: 'D+2 / T+4~7', qc: '质检退回 · 财务章节冲突', steps: [['12-19', '订单受理'], ['12-20', '调研完成'], ['12-21 09:30', '质检退回：财务章节与 S1 冲突'], ['待办', '重新核对后再次提检']] }
]

// ===== 后台 =====
export const PERM_MODS = ['数据源接入', '字典与映射', '质量规则', '模型配置', '产品上架', '客户管理', '权限变更']
export const PERM_ROLES_INIT = [
  ['系统管理员', [1, 1, 1, 1, 1, 1, 1]],
  ['数据治理', [1, 1, 1, 0, 1, 0, 0]],
  ['产品经理', [0, 1, 0, 0, 1, 1, 0]],
  ['模型部门', [0, 0, 0, 1, 0, 0, 0]],
  ['售前/销售', [0, 0, 0, 0, 0, 1, 0]],
  ['机构管理员', [0, 0, 0, 0, 0, 1, 0]]
]

export const APPRS = [
  { no: 'AP-1221-01', type: '临时提权', who: '周七', what: '客户档案导出（客户 C-0021）', st: '待审批' },
  { no: 'AP-1221-02', type: '大额折扣 18%', who: '王五', what: '头部跨境电商 · 标准报告 500 份', st: '待审批' },
  { no: 'AP-1220-03', type: '报告加急', who: '李四', what: '增值报告 RPT-PRE-0117', st: '已通过' }
]

export const INNER_ACCTS_INIT = [
  { name: '李四', dept: '销售 · 武汉', role: '售前/销售', st: '在职' },
  { name: '张三', dept: '风控 · 武汉', role: '风控分析师', st: '在职' },
  { name: '王五', dept: '销售 · 深圳', role: '售前/销售', st: '在职' },
  { name: '钱七', dept: '运营 · 上海', role: '运营', st: '离职冻结中' },
  { name: '周七', dept: '售前 · 北京', role: '售前', st: '调岗改权限中' }
]

export const CLIENT_ACCTS_INIT = [
  { co: '华信银行（授信部）', sub: '1 主 + 12 子', seat: 20, quota: 2000, conc: 50, st: '生效中' },
  { co: '某央企信保', sub: '1 主 + 8 子', seat: 15, quota: 1500, conc: 30, st: '生效中' },
  { co: '试点券商 A', sub: '1 主 + 5 子（试用）', seat: 8, quota: 300, conc: 10, st: '试用' }
]

export const AUTHS = [
  { item: '发票数据授权采集', sub: 'PT Nusantara Logistik', st: '已签 · 生效', end: '2026-06-01 ~ 2027-05-31' },
  { item: '税务数据授权采集', sub: 'Bharat Steel Works', st: '即将到期 · 30 天', end: '至 2027-01-20' },
  { item: '付款表现数据授权', sub: 'S5 源 62 国主体', st: '按合同批次', end: '滚动续签' }
]

export const CUSTS_INIT = [
  { id: 'C-0007', name: '华信银行', ind: '金融机构', cls: 'A · 战略', sales: '李四（武汉）', trend: '▲ +12.6%', health: 91, renew: '2027-06-30', next: '智象领航二期验收', api: '62.1万', orders: 216 },
  { id: 'C-0012', name: '某央企信保', ind: '央企', cls: 'A · 战略', sales: '李四（武汉）', trend: '— 持平', health: 86, renew: '2027-01-28 · 预警', next: '12-28 续约评审会', api: '38.4万', orders: 143 },
  { id: 'C-0031', name: '头部跨境电商', ind: '上市公司', cls: 'A', sales: '王五（深圳）', trend: '▲ +21%', health: 88, renew: '2027-03-15', next: 'KYB 模块 POC 部署', api: '26.8万', orders: 98 },
  { id: 'C-0044', name: '东南亚某银行', ind: '金融机构', cls: 'B · 重点', sales: '周七（北京）', trend: '▲ +8%', health: 74, renew: '试用转正谈判', next: 'MCP 数据服务试点', api: '8.2万', orders: 41 },
  { id: 'C-0058', name: '大宗贸易集团', ind: '外贸企业', cls: 'C · 成长', sales: '钱七（上海）', trend: '▼ -6%', health: 61, renew: '2027-02-10', next: '唤回任务 · 升配沟通', api: '3.1万', orders: 27 }
]

export const PARTNERS_INIT = [
  { name: '华东征信服务商 A', lvl: '金牌', rate: '25%', n: 31, st: '12 月已结' },
  { name: '华南代理商 B', lvl: '银牌', rate: '18%', n: 14, st: '12 月待结 ¥14.2万' },
  { name: '出海咨询伙伴 C', lvl: '银牌', rate: '15%', n: 9, st: '已结' }
]

export const LEADS_INIT = [
  { co: '某新能源车企（慕尼黑展会）', src: '会展 / 沙龙', score: 88, owner: '—' },
  { co: '某跨境物流集团（官网留资）', src: '官网留资', score: 76, owner: '—' },
  { co: '某中东贸易商（渠道推荐）', src: '渠道推荐', score: 71, owner: '—' },
  { co: '某银行海外事业部（招投标平台）', src: '招投标平台', score: 65, owner: '王五（深圳）' }
]

export const PRICES = [
  { p: '速达报告', price: '¥680 / 份', disc: '阶梯：≥100 份 88 折' },
  { p: '标准报告', price: '¥2,800 / 份', disc: '行业折扣 ≤15%' },
  { p: '增值报告', price: '¥8,800 / 份', disc: '行业折扣 ≤15%' },
  { p: 'API 按量', price: '¥0.8 / 次起', disc: '包年包量：5万次 85 折' },
  { p: '动态监控', price: '¥1,880 / 企业 / 年', disc: '≥100 家 8 折' }
]

export const PROMOS = [
  { n: '新客试用包', rule: '速达报告 5 份免费 · 单主体限 1 次', eff: '转化率 34%', on: true },
  { n: '续费满减券', rule: '满 ¥5万 减 ¥3,000 · 不可叠加', eff: '核销率 61%', on: true },
  { n: '监控赠次', rule: '年付赠 2 家监控席位', eff: '拉动升配 18 单', on: false }
]

export const AUTOS = [
  { n: '套餐到期前 15 天', act: '续费提醒 + 专属顾问跟进', cnt: '42 家', on: true },
  { n: '连续 30 天未登录', act: '唤回邮件 + 5 份速达报告券', cnt: '17 家 · 唤回 6', on: true },
  { n: '调用量达配额 80%', act: '升配提示 + 弹性包推荐', cnt: '23 家 · 升配 5', on: true }
]

export const TPLS = [
  { n: '海外速达', v: 'v3.2', ch: '6/6 必选', sla: '30–50 分钟', perm: '—' },
  { n: '海外标准', v: 'v3.2', ch: '9 章（海关可关）', sla: 'T+1~3', perm: '—' },
  { n: '海外增值', v: 'v3.1', ch: '11 章（洞察必选）', sla: 'T+7~9', perm: '分析师结论字段级管控' }
]

export const OPS_TICKETS = [
  { no: 'TK-8812', title: '试点券商 A 沙箱联调 415 报错', cat: '技术工单', st: '待认领' },
  { no: 'TK-8810', title: '某央企信保 数据授权续签咨询', cat: '业务咨询', st: '处理中 · 李四' },
  { no: 'TK-8806', title: '华信银行 报告加急申请', cat: '服务请求', st: '已闭环' },
  { no: 'TK-8801', title: '客户授权链核验（S6 税务源）', cat: '合规审计', st: '已闭环 · 通过' }
]

export const NOTIFY = [
  { t: '预警', title: 'Muster 制裁关联方人工复核待处理', d: '欧盟名单间接命中 8%（<25% 阈值），请完成合规复核并更新授信策略', time: '今天 09:32', read: false },
  { t: '审批', title: 'S9 拉美数据源接入评估待审批', d: '六维打分 72.4 分，建议小规模试点，待你确认', time: '今天 09:05', read: false },
  { t: '系统', title: 'S5 付款表现源延迟已切备用源', d: '源延迟 4h 触发 P2 告警，已切备用源，恢复窗口 4h', time: '今天 08:40', read: false },
  { t: '预警', title: 'Sao Paulo Comercio 动态评级下调 B- → C', d: '控股股东股权冻结（关联传导），动态评价模型自动重评', time: '昨天 16:20', read: true },
  { t: '营销', title: '白皮书新增线索 312 条待分配', d: '《中企出海合规指南》下载线索，市场部移交销售跟进', time: '昨天 10:00', read: true },
  { t: '系统', title: '12 月数据质量月报已生成', d: '执行 1.2 万次校验，通过率 99.4%，报告已归档并分发', time: '12-16 09:00', read: true },
  { t: '预警', title: 'Andes Mining SAC 逾期指数突破 70', d: '付款表现持续恶化（71/100），建议冻结新增敞口', time: '12-14 11:05', read: true }
]

export const AI_QUESTIONS = [
  '帮我看一下 Everest Trading FZE 能不能进入供应商准入名单',
  '筛查 Muster、Delta Components、Anatolia Metals 三家供应商的风险',
  '给 Sao Paulo Comercio 出一份尽调要点',
  'Muster 的关联方里有没有风险会传导到我的客群',
  '帮 Everest Trading FZE 测算赊销额度'
]

// AI 问数匹配引擎（沿用 v5）
export function aiMatch(q) {
  const s = q.toLowerCase()
  const REF = '证据来源：S1 官方登记簿（2026-11）· S2 股权数据 · S3 管控名单（实时）· 评分卡 ovs-scorecard-2.4 · 置信度 0.93'
  const REF2 = '证据来源：S1 财务 · S5 付款行为 · 动态评价模型输出 · 置信度 0.9'
  if (s.includes('准入')) return { a: '<b>「Everest Trading FZE」供应商准入核验（意图：查风险 · 准入）：</b><br><br>· 证照真伪：✓ 与登记信息一致　· 经营异常：✓ 未列入　· 失信被执行：✓ 无　· 制裁：✓ 10+ 组织未命中<br>· 准入模型评分：<b style="font-size:15px">78 / 100 → <span style="color:#1e8e3e">✓ 准入</span></b>（≥70 准入 / 50–70 复核 / <50 拒绝）<br>· 建议：综合信用报告（1–3 工作日）+ 账期 30 天起步', ref: '证据来源：S2 登记数据 · S3 名单（实时）· 准入模型 ovs-admit-1.8 · 置信度 0.91' }
  if (s.includes('筛查') || s.includes('三家')) return { a: '<b>三家供应商风险筛查（意图：查风险 · 批量）：</b><br><br>· <b>Delta Components KK</b>（A/89）：全项通过 → 低风险<br>· <b>Muster Maschinenbau</b>（B+/72）：制裁关联方间接命中 8%（<25%）→ 关注 · 人工复核<br>· <b>Anatolia Metals</b>（B/62）：欠税公告 1 条 → 关注；里拉敞口建议套保<br><br>按风险排序：Delta &lt; Muster &lt; Anatolia。', ref: '证据来源：S3 名单（实时）· 税务公示 · S5 付款 · 置信度 0.9+' }
  if (s.includes('尽调')) return { a: '<b>「Sao Paulo Comercio LTDA」尽调要点（意图：要报告）：</b><br><br>① 主体风险：控股股东股权冻结（传导 51%）→ 动态评级 B- → C，建议压缩敞口<br>② 财务：净利率 1.2% · 流动比率 0.9 · 逾期付款指数 63/100 → 偿债偏弱<br>③ 治理：2 年内法代变更 2 次<br>④ 制裁：10+ 组织未命中<br>⑤ 建议：现款现货 / 全额担保 · 月度监控 · 逐单审批<br><br>如需正式文件：建议调用<b>信用调查报告</b>（4–7 工作日）。', ref: '证据来源：动态评价模型 · S1/S2/S5 · 置信度 0.89' }
  if (s.includes('关联') || s.includes('传导')) return { a: '<b>关联风险传导排查（意图：查关系）：</b><br><br>传导路径：Muster Trading GmbH（欧盟名单实体）→ 60% 关联持股 → Muster Maschinenbau（间接 8% < 25%）。<br>· 对客群影响：同集团客商 3 家，敞口合计 €320 万<br>· 传导等级：关注（未达 25% 强制拦截线）<br>· 处置工单 DP-1221-01 · 合规组接手中<br><br>股权穿透可达 15 层，识别围标串标、隐性关联、虚假贸易。', ref: '证据来源：S2 股权库（穿透 4 层）· S3 名单 · 工单 · 置信度 0.94' }
  if (s.includes('欠税')) return { a: '<b>「Anatolia Metals AS」欠税详情：</b><br><br>· 欠税公告 1 条（2026-12 新增）：所得税滞纳 · USD 4.2 万<br>· 事件分级：关注<br>· 连带提示：里拉敞口建议套保；付款指数 42/100<br><br>该主体准入评分 58 → 复核，建议补充担保后准入。', ref: '证据来源：税务公示 · 准入模型 ovs-admit-1.8 · 置信度 0.9' }
  if (s.includes('贸易真实性') || s.includes('海关')) return { a: '<b>「Everest Trading FZE」贸易真实性核验：</b><br><br>· 近 12 月海关记录 1,847 条 · 中东非航线 22 条<br>· 交易对手验证：核心对手均有连续往来记录 ✓<br>· 转口风险：大宗转口贸易需抽凭（风险项 -1 已计入评分）<br><br>海关数据 50 亿条 · 200+ 国家，可用于交易对手验证与竞对贸易监测。', ref: '证据来源：S4 海关贸易库 · 置信度 0.92' }
  if (s.includes('额度')) return { a: '<b>额度测算（量化模型输出 · AI 仅解读）：</b><br><br>· Everest Trading FZE（B+/71）：赊销额度建议 <b>USD 40–60 万</b> · 预付额度 USD 20 万<br>· 模型：ovs-quota-2.1 · 含 20% 安全边际 · 置信度 82%<br>授信策略：B+ → 账期 30–60 天 + 标准额度 + 应收账款保险（可选）。', ref: '证据来源：额度模型 ovs-quota-2.1 · S1/S5 · 置信度 0.82' }
  if (s.includes('司法') || s.includes('涉诉') || s.includes('诉讼')) return { a: '<b>「Muster Maschinenbau GmbH」司法涉诉情况：</b><br><br>· 主体自身：近 24 个月无重大涉诉，无失信被执行、无限高记录<br>· 关联传导：Muster Trading GmbH 少数股东 2026-09 新增入列欧盟制裁名单（间接 8% < 25%）→ 已标记人工复核<br>· 客群提示：同集团客商 Sao Paulo 存在控股股东股权冻结（传导 51%），动态评级已调至 C<br><br><b>结论：</b>主体司法风险低，关注点在关联制裁传导路径。', ref: REF }
  if (s.includes('对比') || s.includes('偿债')) return { a: '<b>批量对比结论（口径已按财年/币种归一）：</b><br><br>偿债稳健度：Muster（B+/72）> Delta Components（A/89）> Sao Paulo（C/44）<br>· 流动比率：1.6 / 2.1 / 0.9<br>· 逾期付款指数：18/100 / 12/100 / 63/100<br>· 事件面：Sao Paulo 控股股东股权冻结，动态评级 C<br><br><b>建议：</b>Sao Paulo 采用现款现货 + 压缩敞口；Delta 可提升账期至 60 天。', ref: REF2 }
  if (s.includes('评级') || s.includes('依据') || (s.includes('风险') && s.includes('muster'))) return { a: '<b>「Muster Maschinenbau GmbH」评级依据（B+ / 72）：</b><br><br>· 运营实力 30/40 —— 成立 39 年 · 经营治理稳定（90%）· 竞争能力中游（55%）<br>· 财务表现 36/50 —— 盈利 8.4% · 偿债稳健（流动比率 1.6）<br>· 国家信用 7/10 —— 德国主权 AAA · 透明度高<br>· 调整项 -1 —— 制裁关联方（间接 8%）风险扣减<br><br><b>结论：</b>违约概率较低，建议常规合作 + 季度监控。<b>打分由量化模型输出，AI 仅做解读与证据梳理。</b>', ref: REF }
  if (s.includes('股价') || s.includes('投资建议')) return { a: '⛔ <b style="color:#c63b22">该问题超出本服务边界，已拒答。</b><br><br>智象·海外云是企业征信与信用风险数据服务，不提供证券价格预测与投资建议。可替代提供：企业持续经营风险评估 · 交易对手制裁/UBO/国别筛查 · 信用评级与建议额度测算。', ref: '边界规则：投资建议 → 拒答 · 全链路留痕' }
  return { a: '<b>请允许我先确认您的意图 🙋</b>（意图识别：提问较模糊）<br><br>您是想：<br>· <b>查基础信息</b>——工商 / 股东 / 变更 / 财务全貌<br>· <b>查风险</b>——司法涉诉 / 制裁 / 欠税 / 舆情<br>· <b>查关系</b>——股权 / 担保 / 供应穿透（可达 15 层）<br>· <b>要报告</b>——尽调 / 授信 / 风控报告<br><br>可以直接补充，例如：「查 Muster 的司法风险」「给 Sao Paulo 出尽调要点」。', ref: '意图识别与澄清：区分查基础信息 / 查风险 / 查关系 / 要报告四类' }
}
