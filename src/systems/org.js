import { clamp } from '../core/util.js';
import {
  PROJECT_TYPES,
  SELECTION_METHODS,
  STRUCTURES,
} from '../content/organizations.js';
import { POLITY_FORMS } from '../content/polities.js';
import { computeModifiers } from './effects.js';

export const INVESTIGATION_GRADES = {
  1: { name: '粗疏', knowledge: 3, desc: '只能确认基本前例，执行要点语焉不详。' },
  2: { name: '可用', knowledge: 6, desc: '能辨明主要关窍，但细节仍须自己拿捏。' },
  3: { name: '详实', knowledge: 9, desc: '案例、条件与执行难点都有较清楚的交代。' },
};

export function gradeName(score) {
  if (score >= 85) return '上';
  if (score >= 70) return '中上';
  if (score >= 55) return '中';
  if (score >= 40) return '中下';
  return '下';
}

export function evalVerdict(type, estimate) {
  if (type === 'policy' || type === 'reform' || type === 'integrate') {
    return estimate >= 60 ? '可望在行' : '恐将走样';
  }
  if (type === 'convert' || type === 'diffuse') {
    return estimate >= 60 ? '可望成器' : '恐成败笔';
  }
  return estimate >= 60 ? '可期' : '堪忧';
}

function weightedAdj(value, weight) {
  return value * (0.35 + (weight || 0));
}

export function converge(current, target, turns) {
  let v = current;
  for (let i = 0; i < turns; i += 1) v += (target - v) * 0.25;
  return v;
}

/**
 * 由两轴与项目类型得到画像。预估与逐季结算同源：
 * 进度每季 = 100 / 基准季数 × 速度系数；质量与偏差每季走 25% 差距。
 */
export function evaluateOrg({
  type,
  selection,
  structure,
  difficulty = 2,
  duration = 4,
  baseCost = 10,
  context = null,
  form = 'tribal',
}) {
  const ptype = PROJECT_TYPES[type];
  const sel = SELECTION_METHODS[selection];
  const str = STRUCTURES[structure];
  if (!ptype || !sel || !str) throw new Error(`未知组织或项目类型：${type}/${selection}/${structure}`);
  const w = ptype.weights;
  const ctx = {
    speed: 0, quality: 0, compliance: 0, cost: 0, costReduction: 0,
    reasons: [], ...(context || {}),
  };
  const reasons = [...ctx.reasons];

  let ctxQuality = ctx.quality;
  let ctxCompliance = ctx.compliance;
  let ctxSpeed = ctx.speed;

  // 政体—组织错配：不是数值微调，而是会显著改变结果的制度摩擦。
  if (form === 'tribal' && structure === 'bureaucracy') {
    ctxQuality -= 8;
    ctxCompliance -= 8;
    ctxSpeed -= 0.1;
    reasons.push('部落联盟缺少簿籍与常设文吏，科层难以运转（质量、合规、速度受损）');
  }
  if (form === 'stratocracy' && structure === 'council') {
    ctxQuality -= 4;
    reasons.push('军政执政团不耐合议拖沓（质量受损）');
  }
  if (['policy', 'reform', 'integrate'].includes(type) && structure === 'franchise') {
    ctxCompliance -= 8;
    reasons.push('包干者的收益与政策目标不一致（偏差显著升高）');
  }
  if (type === 'war' && selection === 'merit') {
    ctxQuality += 4;
    reasons.push('功绩选拔与战功升迁相合（质量提升）');
  }
  if (type === 'convert' && selection === 'sortition') {
    ctxQuality -= 3;
    reasons.push('技术转化需要专门知识，抽签难觅内行（质量受损）');
  }
  if (type === 'policy' && selection === 'hereditary' && ['monarchy', 'tribal'].includes(form)) {
    ctxCompliance += 2;
    reasons.push('旧族熟悉乡里且有守成之意（合规略升）');
  }

  const dims = ['speed', 'quality', 'compliance', 'innovation', 'cost'];
  const val = {};
  for (const dim of dims) {
    val[dim] = (sel.attrs[dim] || 0) + (str.attrs[dim] || 0);
  }
  const adj = (dim) => weightedAdj(val[dim], w[dim] || 0);

  const speedMult = clamp(1 + 0.28 * adj('speed') + ctxSpeed, 0.5, 1.8);
  const qualityTarget = clamp(64 + 18 * adj('quality') + 8 * adj('innovation') - 4 * difficulty + ctxQuality, 10, 97);
  const deviationTarget = clamp(24 - 20 * adj('compliance') - 5 * adj('quality') + 2.5 * difficulty - ctxCompliance, 0, 95);
  const costMult = clamp(1 + 0.2 * adj('cost') + ctx.cost, 0.6, 1.8);
  const reduction = clamp(ctx.costReduction || 0, 0, 0.75);
  const costPerTurn = Math.max(1, Math.round(baseCost * (1 - reduction) * costMult));
  const ratePerTurn = (100 / duration) * speedMult;
  const turnsEstimate = Math.max(1, Math.ceil(duration / speedMult));
  const qualityFinal = converge(50, qualityTarget, turnsEstimate);
  const deviationFinal = converge(15, deviationTarget, turnsEstimate);
  const estimate = clamp(0.55 * qualityFinal + 0.45 * (100 - deviationFinal), 0, 100);

  return {
    type,
    form,
    selection,
    structure,
    weights: w,
    attrs: { ...sel.attrs, ...str.attrs },
    val,
    speedMult,
    qualityTarget,
    deviationTarget,
    costMult,
    costReduction: reduction,
    costPerTurn,
    ratePerTurn,
    turnsEstimate,
    qualityFinal,
    deviationFinal,
    estimate,
    rating: gradeName(estimate),
    verdict: evalVerdict(type, estimate),
    reasons,
    duration,
  };
}

/**
 * 执行情境：地区秩序、归附、自治，以及已生效的行政/推广类加成。
 * 这些修正均会在预估和奏报中列出原因，不做暗改。
 */
export function buildProjectContext(game, { type, targetRegionId = null }) {
  const player = game.polities[game.playerId];
  const mods = computeModifiers(game);
  const ctx = { speed: 0, quality: 0, compliance: 0, cost: 0, costReduction: 0, reasons: [] };

  const owned = targetRegionId
    ? [game.regions[targetRegionId]]
    : Object.values(game.regions).filter((r) => r.ownerId === player.id);
  const totalPop = owned.reduce((sum, r) => sum + Math.max(0.1, r.pop), 0) || 1;
  const avg = (key) => owned.reduce((sum, r) => sum + r[key] * Math.max(0.1, r.pop), 0) / totalPop;
  const avgOrder = avg('order');
  const avgBelonging = avg('belonging');
  const avgAutonomy = avg('autonomy');
  const applyBelonging = ['policy', 'integrate', 'reform', 'diffuse'].includes(type);

  const disorderPenalty = Math.max(0, Math.round((55 - avgOrder) / 14));
  let alienPenalty = 0;
  if (applyBelonging) alienPenalty = Math.max(0, Math.round((60 - avgBelonging) / 20));
  // 拓殖面对的本来就是低秩序边地：惩罚减半，但仍不可忽视。
  const orderImpact = type === 'colony' ? Math.round(disorderPenalty / 2) : disorderPenalty;
  const belongImpact = type === 'colony' ? Math.round(alienPenalty / 2) : alienPenalty;
  if (orderImpact > 0) {
    ctx.quality -= orderImpact;
    ctx.compliance -= orderImpact * 2;
    ctx.reasons.push(`辖地秩序偏低（质量 −${orderImpact}，合规受损）`);
  }
  if (belongImpact > 0) {
    ctx.quality -= belongImpact;
    ctx.compliance -= belongImpact * 2;
    ctx.reasons.push(`新附之民尚未归心（质量 −${belongImpact}，合规受损）`);
  }

  const complianceKeys = ['policy', 'integrate', 'diffuse', 'reform'];
  if (complianceKeys.includes(type) && mods.complianceBonus > 0) {
    const bonus = Math.round(mods.complianceBonus);
    ctx.compliance += bonus;
    ctx.reasons.push(`考课、文书与户籍传统（偏差 −${bonus}）`);
  }
  if (type === 'integrate' && mods.integrateBonus > 0) {
    const bonus = Math.round(mods.integrateBonus * 25);
    ctx.quality += bonus;
    ctx.reasons.push(`同文、印刷与屯垦经验有利于设治（质量 +${bonus}）`);
  }
  if (type === 'convert' && mods.investigationBonus > 0) {
    const bonus = Math.round(mods.investigationBonus * 12);
    ctx.quality += bonus;
    ctx.reasons.push(`学馆与调查传统提升技术转化质量（质量 +${bonus}）`);
  }
  if (mods.projectSpeedBonus > 0) {
    ctx.speed += mods.projectSpeedBonus;
    ctx.reasons.push(`机械与工程经验使项目提速（速度 +${Math.round(mods.projectSpeedBonus * 100)}%）`);
  }
  if (mods.projectCostDiscount > 0) {
    ctx.cost -= Math.min(0.5, mods.projectCostDiscount);
    ctx.reasons.push(`俭省与包干经验使项目省费（成本约降 ${Math.round(Math.min(0.5, mods.projectCostDiscount) * 100)}%）`);
  }
  if (type === 'colony') {
    if (mods.colonySpeedBonus > 0) {
      ctx.speed += mods.colonySpeedBonus;
      ctx.reasons.push(`屯田经验有利于拓殖（速度 +${Math.round(mods.colonySpeedBonus * 100)}%）`);
    }
    if (mods.colonyCostReduction > 0) {
      ctx.costReduction = mods.colonyCostReduction;
      ctx.reasons.push(`拓殖成本降低 ${Math.round(mods.colonyCostReduction * 100)}%`);
    }
  }
  return ctx;
}

/**
 * 调查档案等级：只看制度，不再看任何人物专长。
 * 初始 2「可用」；制度调查加成（investigationBonus）达到 0.2 时 3「详实」；等级映射仍为 1–3。
 * 兼容旧三参调用 (game, memberOrNode, node)：有第三参时取第三参为节点；节点缺失返回 2。
 */
export function investigationGradeFor(game, nodeOrLegacyMember, maybeNode) {
  // 旧三参 (game, memberOrNode, node)：第三参才是节点（即使为 null 也不能回落到第二参）。
  const node = arguments.length >= 3 ? maybeNode : nodeOrLegacyMember;
  if (!node || typeof node !== 'object') return 2;
  const mods = computeModifiers(game);
  const bonus = (mods.investigationBonus || 0) >= 0.2 ? 1 : 0;
  return clamp(2 + bonus, 1, 3);
}

export function describeFit(formId) {
  return POLITY_FORMS[formId]?.name || formId;
}
