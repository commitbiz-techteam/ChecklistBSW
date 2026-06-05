export interface QuestionOption {
  value: string;
  label: string;
  description?: string;
}

export interface Step {
  id: number;
  type: 'select' | 'multi' | 'form';
  title: string;
  subtitle?: string;
  question: string;
  options?: QuestionOption[];
  footerNote?: string;
}

export const WIZARD_STEPS: Step[] = [
  {
    id: 1,
    type: 'select',
    title: 'Primary Purpose',
    subtitle: 'This helps personalize your checklist.',
    question: 'What is the primary purpose of your BVI company?',
    options: [
      { value: 'holding', label: 'Holding', description: 'Holding shares, property, or investment assets' },
      { value: 'trading', label: 'Trading', description: 'Buying and selling goods or services internationally' },
      { value: 'tax_planning', label: 'Tax Planning', description: 'Optimizing international tax structures legally' },
      { value: 'ecommerce', label: 'E-commerce', description: 'Running online store or digital service business' },
      { value: 'asset_protection', label: 'Asset Protection', description: 'Securing personal/corporate wealth in a stable jurisdiction' }
    ],
    footerNote: 'Takes less than a minute.'
  },
  {
    id: 2,
    type: 'select',
    title: 'Residency Status',
    subtitle: 'This helps personalize your checklist.',
    question: 'What is your residency status?',
    options: [
      { value: 'resident', label: 'Resident', description: 'You are currently residing in the BVI' },
      { value: 'non_resident', label: 'Non-resident', description: 'You reside outside the BVI (most common)' }
    ],
    footerNote: 'Takes less than a minute.'
  },
  {
    id: 3,
    type: 'select',
    title: 'Company Structure',
    subtitle: 'Determine structural complexity.',
    question: 'How many shareholders and directors will the company have?',
    options: [
      { value: 'single', label: 'Single Member', description: '1 Person acting as sole Director and Shareholder' },
      { value: 'small', label: 'Small Team', description: '2 to 4 Directors/Shareholders' },
      { value: 'large', label: 'Large Team', description: '5 or more Directors/Shareholders' }
    ],
    footerNote: 'Standard structures are incorporated faster.'
  },
  {
    id: 4,
    type: 'select',
    title: 'Share Capital',
    subtitle: 'BVI standard authorized share capital.',
    question: 'What is your proposed initial share capital?',
    options: [
      { value: 'standard', label: 'Standard ($50,000)', description: '50,000 shares of $1.00 (Standard, avoids higher government fees)' },
      { value: 'micro', label: 'Micro ($10,000 or less)', description: 'Fewer shares for simpler or private holdings' },
      { value: 'high', label: 'High Capital ($100,000+)', description: 'Required for specific corporate or banking requirements' }
    ],
    footerNote: 'Standard $50,000 capital is the most cost-effective.'
  },
  {
    id: 5,
    type: 'multi',
    title: 'Required Services',
    subtitle: 'Select all options that apply to you.',
    question: 'Which services do you require assistance with?',
    options: [
      { value: 'incorporation', label: 'Company Incorporation', description: 'Full legal formation and BVI government registration' },
      { value: 'office', label: 'Registered Agent & Office', description: 'Mandatory local address and representative (Provided by BSW)' },
      { value: 'banking', label: 'Corporate Bank Account Assistance', description: 'Introductions and preparation for top-tier international banks' },
      { value: 'nominee', label: 'Nominee Services', description: 'Professional nominee directors or shareholders for privacy' },
      { value: 'compliance', label: 'Tax & Compliance Maintenance', description: 'Economic Substance, FATCA, CRS filings, and local compliance' }
    ],
    footerNote: 'You can modify these choices at any time.'
  },
  {
    id: 6,
    type: 'select',
    title: 'Banking Preference',
    subtitle: 'Where would you like to hold your funds?',
    question: 'Do you have a preferred bank account location?',
    options: [
      { value: 'bvi', label: 'BVI Local Bank', description: 'Establish banking directly in the British Virgin Islands' },
      { value: 'asia', label: 'Singapore / Hong Kong', description: 'Asia\'s leading financial hubs with advanced multi-currency accounts' },
      { value: 'europe', label: 'Switzerland / EU / UK', description: 'Reputable private banking and solid European stability' },
      { value: 'neobank', label: 'Offshore Neobank / EMI', description: 'Fastest digital onboarding, ideal for startups and trading (1-2 weeks)' }
    ],
    footerNote: 'Banking approval requirements depend heavily on residency and business activity.'
  },
  {
    id: 7,
    type: 'select',
    title: 'Timeline',
    subtitle: 'Planning your incorporation date.',
    question: 'What is your timeline for starting this project?',
    options: [
      { value: 'immediate', label: 'Immediately', description: 'Ready to start incorporation within 1-2 weeks' },
      { value: 'one_month', label: 'Within 1 Month', description: 'Gathering documents, planning to launch soon' },
      { value: 'three_months', label: 'Within 3 Months', description: 'Evaluating structures and offshore options' },
      { value: 'research', label: 'Just Researching', description: 'Exploring feasibility and cost estimations' }
    ],
    footerNote: 'BVI company incorporation typically takes 3-5 business days once documents are ready.'
  },
  {
    id: 8,
    type: 'form',
    title: 'Generate Checklist',
    subtitle: 'Almost there! Enter details to view your custom report.',
    question: 'Where should we send your personalized BVI checklist?'
  }
];

export interface ChecklistTask {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'completed';
  requiredDoc?: string;
  expertRequired: boolean;
}

export const generateCustomChecklist = (answers: Record<number, string | string[]>): ChecklistTask[] => {
  const purpose = (answers[1] as string) || 'holding';
  const residency = (answers[2] as string) || 'non_resident';
  const capital = (answers[4] as string) || 'standard';
  const banking = (answers[6] as string) || 'neobank';

  const tasks: ChecklistTask[] = [
    {
      id: 'name_approval',
      title: 'Company Name Search & Reservation',
      description: `Select 3 name options ending in Ltd, Corp, or Inc. Since your purpose is ${purpose}, we will check name availability with the BVI Registry.`,
      status: 'pending',
      expertRequired: false
    },
    {
      id: 'appoint_agent',
      title: 'Appoint Business Setup Worldwide as Registered Agent',
      description: 'Under BVI law, you must appoint a licensed Registered Agent and maintain a registered office address in the BVI. BSW handles this automatically.',
      status: 'pending',
      expertRequired: true
    },
    {
      id: 'due_diligence',
      title: `Prepare KYC & Due Diligence for ${residency === 'resident' ? 'Resident' : 'Non-resident'} Owner`,
      description: `Gather certified passport copy, utility bill (less than 3 months old), and a professional reference letter. Additional compliance checks apply for ${residency} status.`,
      status: 'pending',
      expertRequired: false
    },
    {
      id: 'memo_articles',
      title: 'Draft Memorandum & Articles of Association (M&A)',
      description: `Draft the constitution of the company. A standard capital structure of ${capital === 'standard' ? '$50,000 (50,000 shares of $1)' : '$10,000 or custom shares'} will be detailed in the M&A.`,
      status: 'pending',
      expertRequired: true
    },
    {
      id: 'registry_filing',
      title: 'Submit Filing & Register of Directors to BVI Registry of Corporate Affairs',
      description: 'Pay the government fees and register the company. The first Directors must be officially appointed within 30 days of incorporation.',
      status: 'pending',
      expertRequired: true
    },
    {
      id: 'tax_regulatory',
      title: purpose === 'tax_planning' || purpose === 'holding' 
        ? 'Register for FATCA / CRS & Evaluate Economic Substance Classification'
        : 'Register for BVI Business License & Regulatory Clearances',
      description: purpose === 'tax_planning' || purpose === 'holding'
        ? 'Evaluate if the entity is a Relevant Entity conducting Relevant Activity under the BVI Economic Substance Act.'
        : 'Depending on your trading activity, register for necessary import/export codes or local business permits.',
      status: 'pending',
      expertRequired: true
    },
    {
      id: 'bank_account',
      title: `Apply for Corporate Bank Account in ${
        banking === 'bvi' ? 'BVI' : 
        banking === 'asia' ? 'Singapore / Hong Kong' : 
        banking === 'europe' ? 'Switzerland / Europe' : 'Offshore Neobank / EMI'
      }`,
      description: `Prepare the bank package (Certificate of Incorporation, M&A, Register of Directors, and Business Plan) customized for ${
        banking === 'neobank' ? 'fast digital onboarding' : 'traditional corporate banking relationship'
      }.`,
      status: 'pending',
      expertRequired: true
    },
    {
      id: 'annual_compliance',
      title: 'Establish Annual Compliance & Renewal Calendars',
      description: 'Keep your BVI company in good standing by scheduling annual license fee payments (due by May 31 or Nov 30 depending on incorporation date) and compliance updates.',
      status: 'pending',
      expertRequired: true
    }
  ];

  return tasks;
};
