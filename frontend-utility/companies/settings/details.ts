import {ROOT_TABS} from 'Store/companiesStore';
import type {CompanyResponse} from 'Utility/companies/entity';
import {editEntity} from 'Utility/companies/entity';
import {alerts} from 'Store/globalStore';
import {get} from 'svelte/store';
import {
  currentCompany,
  currentOnboardingStep,
  progressIndicators,
} from 'Store/companiesStore';
import type {CompanyDeal} from 'Store/engage/issuer/CompanyDealsStore';
import * as yup from 'yup';
import {urlValidation} from 'Utility/validation';
import {
  companyPublicInfo,
  publicInfoStore,
} from 'Store/engage/issuer/CompanyPublicInfoStore';
import {DealRaiseTypeCodes} from 'Store/ibex/checkouts/investorCheckoutStore';

const formData: FormData = new FormData();

const founded = (): string[] => {
  const years = [];
  for (let i = new Date().getFullYear(); i >= 1900; i--) {
    years.push(`${i}`);
  }
  return years as string[];
};

export const ROUND: string[] = [
  'Seed',
  'Series A',
  'Series B',
  'Series C',
  'Series D',
];
export const INDUSTRY: string[] = [
  'Other',
  'Beverage',
  'Blockchain',
  'Cannabis',
  'CPC',
  'Gaming',
  'Health',
  'Industry',
  'Mining',
  'Real Estate',
  'Retail',
  'Tech',
  'Psychedelics',
];
export const YEARS = founded();

const isObject = (value: string | unknown): boolean =>
  typeof value === 'object' && !(value instanceof File || value === null);

const objectToFormData = (data: unknown, parentKey?: string): void => {
  Object.entries(data).forEach(([key, value]) => {
    const keyWithParent = parentKey ? `${parentKey}[${key}]` : key;

    if (isObject(value)) {
      objectToFormData(value, keyWithParent);
    } else {
      formData.append(keyWithParent, value);
    }
  });
};

const handleResponse = async (data: FormData): Promise<CompanyResponse> => {
  const company = get(currentCompany);
  return await editEntity(data, `${company.id}`);
};

export const onSubmit = async (event: CustomEvent): Promise<void> => {
  objectToFormData(event?.detail?.data);

  try {
    const response = await handleResponse(formData);
    if (response) {
      await publicInfoStore.update(get(companyPublicInfo));
      await progressIndicators.getProgress();

      // Set next step and tab to store
      const onBoardingProgress = get(progressIndicators).progressRate;
      if (onBoardingProgress < 100) {
        const nextTasks = get(progressIndicators).pendingSteps;
        const isTaskFromRootTab = ROOT_TABS.includes(nextTasks[0].parent);
        if (!isTaskFromRootTab) {
          currentOnboardingStep.set({
            tab: nextTasks[0].parent,
            field: nextTasks[0].field,
            calledFromWidget: false,
          });
          progressIndicators.scrollToInputTarget(nextTasks[0].field);
        }
      }
      // Success alert
      alerts.reset();
      alerts.add('success', 'Company updated successfully');
    }
  } catch (_error) {
    alerts.add(
      'danger',
      'The company cannot be updated by this user',
      true,
      true
    );
  }
};

export const validationSchema = yup.object({
  company: yup.object({
    name: yup.string().required('Company Name Required'),
    reply_email: yup.string().email('Invalid email'),
    company_url: urlValidation,
    industry: yup.string(),
    description: yup.string(),
    entity: yup.string(),
  }),
  public: yup.object({
    facebook: urlValidation,
    twitter: urlValidation,
    linkedin: urlValidation,
    instagram: urlValidation,
    youtube: urlValidation,
    spotify: urlValidation,
  }),
  companyPublicInfo: yup.object({
    customInvestUrl: urlValidation,
  }),
});

type CustomLink = {
  id: 'customLink' | 'none';
  title: 'Custom Link' | 'None';
  kind: null;
};

type CompanyDealOrCustomLink = CompanyDeal | CustomLink;

export const dealsListWithDefault = (
  dealsList: CompanyDeal[]
): CompanyDealOrCustomLink[] => {
  // Exclude reg_cf deals from the list of deals for the Invest Now button
  const filteredDealsList = dealsList.filter(
    deal => deal.kind !== DealRaiseTypeCodes.REG_CF
  );

  return [
    {id: 'none', title: 'None', kind: null},
    ...filteredDealsList,
    {id: 'customLink', title: 'Custom Link', kind: null},
  ];
};

export const goToTabVisibilityTab = (): void => {
  currentOnboardingStep.set({
    tab: 'tabsvisibility',
    field: '',
  });
};
