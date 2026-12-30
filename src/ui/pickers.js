// 各类“组织选择器”的配置。配置只描述：任务类型与基准参数、如何预演、确认时提交什么动作、以及确认前的阻断校验。
// 预演与实际立项都调用引擎的 previewOrg / previewIdea 与 specs，保证界面与结算同源。

import { previewIdea, previewOrg } from '../systems/preview.js';
import {
  colonySpec, colonyUpfront, ideaSpec, integrateSpec, reformSpec, techSpec, warSpec,
} from '../systems/specs.js';
import { describeSelectionStructure, getPlayerPolity } from '../systems/effects.js';
import { WAR_AIM_LABELS, opponentOf } from '../systems/war.js';
import { num } from './format.js';

function treasuryText(game) {
  const player = getPlayerPolity(game) || {};
  return num(player.treasury, 1);
}

function insufficientTreasury(game, needed, purpose) {
  const player = getPlayerPolity(game) || {};
  if (Number(player.treasury) >= needed) return null;
  return `府库不足（${purpose}需 ${num(needed)} 金，现有 ${treasuryText(game)} 金）。`;
}

/** 方略 / 文教：定策、重议、复行。 */
export function openIdeaPicker(app, idea, mode = 'enact') {
  const redo = mode !== 'enact';
  const spec = ideaSpec(idea, { redo });
  const confirmLabel = mode === 'enact' ? '定策施行' : mode === 'resume' ? '复行' : '重议';
  const titlePrefix = mode === 'enact' ? '定策施行' : mode === 'resume' ? '复行' : '重议';
  const notes = [];
  if (mode === 'redo') {
    notes.push('重议期间原制停止施行；重议官署完成后，按新落实分与新官署取代原制。');
  }
  if (mode === 'resume') {
    notes.push('复行须另立官署并占用 1 格治理容量；原档案保留。');
  }
  app.openOrgPicker({
    title: `${titlePrefix} · ${idea.name}`,
    spec,
    preview: (selection, structure) => previewIdea(app.game, idea, selection, structure, { redo }),
    action: (selection, structure) => ({
      type: mode === 'enact' ? 'enactIdea' : 'redoIdea',
      ideaId: idea.id,
      selection,
      structure,
    }),
    requireCapacity: mode !== 'redo',
    confirmLabel,
    notes,
  });
}

/** 科技：转化或推广官署。 */
export function openTechStagePicker(app, tech, stage) {
  const spec = techSpec(tech, stage);
  const isConvert = stage === 'convert';
  app.openOrgPicker({
    title: `${isConvert ? '技术转化' : '技术推广'} · ${tech.name}`,
    spec,
    preview: (selection, structure) => previewOrg(app.game, spec, selection, structure),
    action: (selection, structure) => ({
      type: isConvert ? 'startConversion' : 'startDiffusion',
      techId: tech.id,
      selection,
      structure,
    }),
    requireCapacity: true,
    confirmLabel: isConvert ? '设立转化官署' : '设立推广官署',
  });
}

/** 拓殖边地。 */
export function openColonyPicker(app, region) {
  const spec = colonySpec(region);
  const colony = region.colony || {};
  app.openOrgPicker({
    title: `拓殖 · ${colony.name || region.name}`,
    spec,
    preview: (selection, structure) => previewOrg(app.game, spec, selection, structure),
    action: (selection, structure) => ({
      type: 'startColony',
      regionId: region.id,
      selection,
      structure,
    }),
    requireCapacity: true,
    confirmLabel: '启动拓殖',
    extraNotes: (forecast) => {
      const upfront = colonyUpfront(region, forecast);
      return [`立项时先付 ${num(upfront)} 金，并抽调 ${num(colony.popCost, 1)} 万口；此后每季官署费 ${num(forecast.costPerTurn)} 金。`];
    },
    validate: (selection, structure, forecast) => {
      const upfront = colonyUpfront(region, forecast);
      return insufficientTreasury(app.game, upfront + forecast.costPerTurn, '先付金与首季官署费');
    },
  });
}

/** 治下区域设治。 */
export function openIntegratePicker(app, region) {
  const spec = integrateSpec(region.id);
  app.openOrgPicker({
    title: `设治 · ${region.name}`,
    spec,
    preview: (selection, structure) => previewOrg(app.game, spec, selection, structure),
    action: (selection, structure) => ({
      type: 'startIntegration',
      regionId: region.id,
      selection,
      structure,
    }),
    requireCapacity: true,
    confirmLabel: '启动设治',
  });
}

/** 国体改制。 */
export function openReformPicker(app, form) {
  const spec = reformSpec();
  app.openOrgPicker({
    title: `改制 · ${form.name}`,
    spec,
    preview: (selection, structure) => previewOrg(app.game, spec, selection, structure),
    action: (selection, structure) => ({
      type: 'startReform',
      formId: form.id,
      selection,
      structure,
    }),
    requireCapacity: true,
    confirmLabel: '启动改制',
  });
}

/** 主动宣战：选择组织后同时组建征伐官署。 */
export function openWarPicker(app, target, aim) {
  const spec = warSpec(app.game);
  app.openOrgPicker({
    title: `宣战 · ${target.name}`,
    spec,
    preview: (selection, structure) => previewOrg(app.game, spec, selection, structure),
    action: (selection, structure) => ({
      type: 'declareWar',
      targetId: target.id,
      aim,
      selection,
      structure,
    }),
    requireCapacity: true,
    confirmLabel: '宣战并组建征伐官署',
    extraNotes: () => [`战争目标：${WAR_AIM_LABELS[aim] || aim}`],
    validate: (selection, structure, forecast) => insufficientTreasury(app.game, forecast.costPerTurn, '首季军费'),
  });
}

/** 为进行中的战事组建征伐官署。 */
export function openCampaignPicker(app, war, aim = null) {
  const spec = warSpec(app.game);
  const enemy = opponentOf(app.game, war);
  app.openOrgPicker({
    title: `征伐官署 · 对${enemy?.name || '敌国'}战事`,
    spec,
    preview: (selection, structure) => previewOrg(app.game, spec, selection, structure),
    action: (selection, structure) => ({
      type: 'launchCampaign',
      warId: war.id,
      selection,
      structure,
      aim: aim || null,
    }),
    requireCapacity: true,
    confirmLabel: '组建征伐官署',
    extraNotes: () => [`战争目标：${aim ? (WAR_AIM_LABELS[aim] || aim) : `保持当前目标（${WAR_AIM_LABELS[war.aim] || war.aim || '未定'}）`}`],
    validate: (selection, structure, forecast) => insufficientTreasury(app.game, forecast.costPerTurn, '首季军费'),
  });
}

/** 改组在办项目（征伐官署除外）。 */
export function openReorgPicker(app, project) {
  const meta = project.meta || {};
  const spec = {
    type: meta.type || project.kind,
    difficulty: meta.difficulty,
    duration: meta.duration,
    baseCost: meta.baseCost,
    targetRegionId: meta.targetRegionId || null,
  };
  const fee = Math.max(3, Math.round((project.costPerTurn || 0) * 0.5));
  app.openOrgPicker({
    title: `改组 · ${project.name}`,
    spec,
    preview: (selection, structure) => previewOrg(app.game, spec, selection, structure),
    action: (selection, structure) => ({
      type: 'reorganizeProject',
      projectId: project.id,
      selection,
      structure,
    }),
    requireCapacity: false,
    confirmLabel: '确认改组',
    notes: [
      `当前官署：${describeSelectionStructure(project.org)}。改组费 ${num(fee)} 金，改组后进度 −12。`,
    ],
    validate: (selection, structure) => {
      if (project.org && project.org.selection === selection && project.org.structure === structure) {
        return '新官署与当前相同，无须改组。';
      }
      return insufficientTreasury(app.game, fee, '改组费');
    },
  });
}
