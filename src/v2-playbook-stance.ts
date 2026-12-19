export type ContractStance = 'buyer' | 'seller' | 'neutral';

export interface PlaybookRule {
  id: string;
  stance: ContractStance;
  redlineKeyword: string;
  severity: 'high' | 'medium';
  guidance: string;
}

export interface StanceDeviationResult {
  schema: 'DomainResult/v1';
  disclaimer: string;
  stance: ContractStance;
  deviations: Array<{ ruleId: string; severity: 'high' | 'medium'; matched: string; guidance: string }>;
}

export const NON_LEGAL_ADVICE_DISCLAIMER =
  '本结果仅为基于预设合同审核手册的结构化差异提示，不构成执业律师法律意见。';

/**
 * Evaluates contract text against a pluggable enterprise Playbook for buyer/seller/neutral stances.
 */
export function evaluateContractPlaybook(
  contractText: string,
  stance: ContractStance,
  playbook: readonly PlaybookRule[],
): StanceDeviationResult {
  const deviations: StanceDeviationResult['deviations'] = [];
  for (const rule of playbook) {
    if (rule.stance !== stance && rule.stance !== 'neutral') continue;
    if (contractText.includes(rule.redlineKeyword)) {
      deviations.push({
        ruleId: rule.id,
        severity: rule.severity,
        matched: rule.redlineKeyword,
        guidance: rule.guidance,
      });
    }
  }
  return {
    schema: 'DomainResult/v1',
    disclaimer: NON_LEGAL_ADVICE_DISCLAIMER,
    stance,
    deviations,
  };
}
