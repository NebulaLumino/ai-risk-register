import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });

export async function POST(req: NextRequest) {
  try {
    const { orgName, riskTitle, category, description, likelihood, impact, existingControls } = await req.json();

    const prompt = `You are a senior enterprise risk management (ERM) professional.

Generate a comprehensive Risk Register Entry with Mitigation Strategy for ${orgName}.

**Risk Details:**
- Organization: ${orgName}
- Risk Title: ${riskTitle}
- Category: ${category}
- Description: ${description || 'Not specified'}
- Likelihood: ${likelihood}
- Impact: ${impact}
- Existing Controls: ${existingControls || 'None specified'}

Generate a complete risk register document containing:

## 1. RISK REGISTER ENTRY
Complete risk register row with all standard fields:
| Field | Value |
| Risk ID | [Auto-assigned: RR-001]
| Risk Title | ${riskTitle}
| Category | ${category}
| Description | ${description || 'Auto-generated based on title'}
| Risk Owner | [Suggested based on category]
| Risk Date Identified | [Current date]
| Likelihood Rating | ${likelihood}
| Impact Rating | ${impact}
| Inherent Risk Score | [Calculated: Likelihood × Impact]
| Risk Appetite Threshold | [Suggested based on category]

## 2. INHERENT RISK ASSESSMENT
Detailed analysis of the risk in its current state (without controls):
- Risk scenario description
- Causal factors and drivers
- Threat vector or vulnerability
- Maximum credible loss scenario
- Velocity of risk realization
- Correlation with other risks

## 3. CONTROL ENVIRONMENT ASSESSMENT
- Existing controls: ${existingControls || 'None currently identified'}
- Control effectiveness evaluation
- Control gaps and weaknesses
- Residual risk score after controls

## 4. MITIGATION STRATEGY
### Primary Mitigation Approach
Recommended strategy (Avoid / Reduce / Transfer / Accept / Exploit / Share)

### Specific Mitigation Actions
Detailed action plan:
- Immediate actions (0-30 days)
- Short-term measures (30-90 days)
- Long-term structural solutions (90+ days)

### Resource Requirements
- Budget estimate
- Personnel/staffing needs
- Technology/tools required

## 5. KEY RISK INDICATORS (KRIs)
Recommended KRIs to monitor this risk:
- Leading indicators
- Lagging indicators
- Trigger thresholds and escalation points

## 6. CONTINGENCY & RESPONSE PLAN
- Trigger conditions for activation
- Response protocol
- Communication plan
- Recovery objectives

## 7. RISK REGISTER SUMMARY TABLE
| Risk ID | Title | Category | Likelihood | Impact | Inherent Score | Residual Score | Owner | Status |
Complete formatted row.

## 8. MONITORING SCHEDULE
- Review frequency
- Reporting chain
- Governance body for oversight

Format with professional risk management tables, risk matrices, and actionable recommendations.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 2000,
      temperature: 0.7,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
