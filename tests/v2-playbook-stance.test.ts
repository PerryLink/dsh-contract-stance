import { describe, expect, it } from 'vitest';
import {
  evaluateContractPlaybook,
  NON_LEGAL_ADVICE_DISCLAIMER,
} from '../src/v2-playbook-stance.js';

describe('dsh-contract-stance v2 pluggable playbook and DomainResult envelope', () => {
  it('flags stance-specific redline deviations and attaches non-legal-advice disclaimer', () => {
    const res = evaluateContractPlaybook(
      '甲方享有单方无条件解除权，且乙方承担无限连带赔偿责任。',
      'seller',
      [
        { id: 'PB-01', stance: 'seller', redlineKeyword: '无限连带赔偿责任', severity: 'high', guidance: '要求设置赔偿上限' },
        { id: 'PB-02', stance: 'buyer', redlineKeyword: '单方无条件解除权', severity: 'medium', guidance: '买方有利条款' },
      ],
    );
    expect(res.schema).toBe('DomainResult/v1');
    expect(res.disclaimer).toBe(NON_LEGAL_ADVICE_DISCLAIMER);
    expect(res.deviations).toHaveLength(1);
    expect(res.deviations[0]?.ruleId).toBe('PB-01');
  });
});
