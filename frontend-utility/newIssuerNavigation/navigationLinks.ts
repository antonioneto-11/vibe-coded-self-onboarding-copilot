import {originURL} from 'Utility/fetchAuth';
import {viewHistoryItems} from 'Store/viewHistoryItemsStore';
import {type IconProps} from 'Catalyst/components/Icon';
import type {ViewHistoryItem} from 'Types/viewHistoryItem';
import {get} from 'svelte/store';
import {currentCampaign, currentCompanyId} from 'Store/ttw/campaignStore';
import {CampaignState, type TtwCampaign} from 'Types/Ttw/TtwTypes';
import {wholeContext} from 'Store/userContextsStore';
import {settingsStore} from 'Store/ttw/settingSteps';
import type {LaunchChecklistSection} from 'Store/launchChecklistStore';
import type {CompanyPrivilege} from 'Store/currentUserStore';
import {currentUser} from 'Store/currentUserStore';
import type {PrimaryNavOption} from 'Catalyst/components/Navigation';

const AVAILABLE_CONTEXTS = [
  'Enterprise',
  'Company',
  'Team Member',
  'Broker',
  'Verifier',
];
const VALID_ENTITY_TYPES = ['companies', 'enterprises', 'individual'];

const STATIC_LINKS = {
  home: {
    href: `${originURL}/v2/home`,
    icon: 'home',
    label: 'Home',
  },
};

const DEAL_PATH_TO_NAV_LABEL: Record<string, string> = {
  agreement: 'Deal overview',
  landing_page: 'Landing page',
  progress: 'Progress',
  investors: 'Investments',
  emails: 'Emails',
  team: 'Team',
  payment_methods: 'Payment types',
  incentive_tiers: 'Incentives',
};

type TtwNavBase = {
  header: {
    icon: string;
    label: string;
    type: string;
  };
  label: string;
  icon: string;
  hidden?: boolean;
};

type TtwNavigationItem = TtwNavBase & {
  groups?: Array<{
    options: Array<{
      href?: string;
      label: string;
      hidden?: boolean;
    }>;
  }>;
  launchChecklistProgress?: LaunchChecklistSection[];
};

const ttwCampaignNavigation: TtwNavBase = {
  header: {
    icon: 'campaign',
    label: 'Campaign',
    type: 'default',
  },
  label: 'Campaign',
  icon: 'campaign',
  hidden: true,
};

const generateURL = (entityType: string, entityID: number, path: string) => {
  const url = new URL(`${entityType}/${entityID}/${path}`, originURL);
  return url.toString();
};

const getDealsLink = (entityType: string, entityID: number) => {
  let href;

  if (entityType === 'individual') {
    href = `${originURL}/v2/deals`;
  } else {
    href = generateURL(entityType, entityID, 'deals');
  }

  return {
    href,
    icon: 'handshake',
    label: 'Deals',
  };
};

const getCompanyLinks = (entityID: number) => {
  const companyFlags = get(wholeContext)?.default?.flags;
  const ttwEnabled = companyFlags?.enableTtw;
  const taAutomationsCapTableEnabled =
    companyFlags?.taAutomationsCapTableEnabled;

  const engageOptionGroups = [
    {
      href: generateURL('companies', entityID, 'updates'),
      label: 'Updates',
    },
    {label: 'Reservation campaigns'},
    {
      href: generateURL('companies', entityID, 'uploads'),
      label: 'Investor documents',
    },
    {href: generateURL('companies', entityID, 'faqs'), label: 'FAQs'},
    {
      href: generateURL('companies', entityID, 'reservations'),
      label: 'Reservations table',
      hidden: true,
    },
    {label: 'Contacts portal', trailingIcon: 'open_in_new'},
  ];

  const companiesPath = taAutomationsCapTableEnabled
    ? 'v2/companies'
    : 'companies';
  const capTableTabUrl = generateURL(companiesPath, entityID, 'cap-table');
  const onboardingTabUrl = generateURL('v2/companies', entityID, 'onboarding');
  const onboardingDashboardEnabled = companyFlags?.onboardingDashboardEnabled;

  const onBoardingTab = [
    {
      href: onboardingTabUrl,
      icon: 'task_alt',
      label: 'Onboarding',
    },
  ];

  const dividendsTreasuryEnabled = companyFlags?.dividendsTreasuryEnabled;

  const dividendsTab = [
    {
      href: generateURL('companies', entityID, 'financial_account_setup'),
      icon: 'payments',
      label: 'Dividends',
    },
  ];

  const companyLinks = [
    {
      href: generateURL('companies', entityID, 'contacts'),
      icon: 'crowdsource',
      label: 'Contacts',
    },
    {
      href: capTableTabUrl,
      icon: 'communities',
      label: 'Cap Table',
    },
    ...(onboardingDashboardEnabled ? onBoardingTab : []),
    ...(dividendsTreasuryEnabled ? dividendsTab : []),
    {
      header: {
        icon: 'matter',
        label: 'Engage',
        type: 'default',
      },
      label: 'Engage',
      icon: 'matter',
      groups: [
        {
          options: ttwEnabled
            ? engageOptionGroups
            : engageOptionGroups.filter(option => !option.hidden),
        },
      ],
    },
  ];

  return taAutomationsCapTableEnabled && isCompanyAdmin(entityID)
    ? companyLinks
    : companyLinks.filter(link => link.label !== 'Cap Table');
};

const getEnterpriseLinks = (entityID: number) => {
  const userFlags = get(currentUser)?.featureFlags;
  const dividendsTreasuryEnabled = userFlags?.dividends_treasury;

  const dividendsTab = {
    header: {
      icon: 'payments',
      label: 'Dividends',
      type: 'default',
    },
    label: 'Dividends',
    icon: 'payments',
    href: `${originURL}/v2/enterprises/${entityID}/dividend_rounds`,
  };

  return [
    {
      header: {
        icon: 'bar_chart',
        label: 'Analytics',
        type: 'default',
      },
      label: 'Analytics',
      icon: 'bar_chart',
      groups: [
        {
          options: [
            {
              href: generateURL('enterprises', entityID, 'analytics/overview'),
              label: 'Overview',
            },
            {
              href: generateURL('enterprises', entityID, 'analytics/industry'),
              label: 'Industry',
            },
            {
              href: generateURL(
                'enterprises',
                entityID,
                'analytics/investor_details'
              ),
              label: 'Investor details',
            },
            {
              href: generateURL(
                'enterprises',
                entityID,
                'analytics/raise_trends'
              ),
              label: 'Raise trends',
            },
            {
              href: generateURL(
                'enterprises',
                entityID,
                'analytics/demographics'
              ),
              label: 'Demographics',
            },
          ],
        },
      ],
    },
    ...(dividendsTreasuryEnabled ? [dividendsTab] : []),
  ];
};

const getPostLaunchLinks = (campaign: TtwCampaign, companyID: number) => {
  const ttwEnabled = get(wholeContext)?.default?.flags?.enableTtw;

  if (campaign.id === undefined || companyID === undefined) {
    return [];
  }

  const surveyEnabled = campaign.kind === 'survey';

  const surveyItems = [
    {
      href: generateURL(
        'v2/ttw',
        companyID,
        `campaigns/${campaign.id}/settings/survey`
      ),
      label: 'Survey settings',
    },
  ];

  const surveyMenu = surveyEnabled ? surveyItems : [];

  const campaignOptionGroups = [
    {
      href: generateURL(
        'v2/ttw',
        companyID,
        `campaigns/${campaign.id}/analytics`
      ),
      label: 'Overview',
    },
    {
      href: generateURL(
        'v2/ttw',
        companyID,
        `campaigns/${campaign.id}/settings/overview`
      ),
      label: 'Campaign settings',
    },
    ...surveyMenu,
    {
      href: generateURL(
        'v2/ttw',
        companyID,
        `campaigns/${campaign.id}/settings/landing-page`
      ),
      label: 'Landing page',
    },
    {
      href: generateURL('companies', companyID, 'reservations'),
      label: 'Reservations table',
      hidden: true,
    },
    {
      href: generateURL(
        'v2/ttw',
        companyID,
        `campaigns/${campaign.id}/settings/emails`
      ),
      label: 'Emails',
    },
  ];

  const campaignGroups = [
    {
      options: ttwEnabled
        ? campaignOptionGroups
        : campaignOptionGroups.filter(option => !option.hidden),
    },
  ];

  if (campaign.state === CampaignState.DRAFT) return [ttwCampaignNavigation];

  return [
    {
      ...ttwCampaignNavigation,
      groups: campaignGroups,
    },
  ];
};

const getPreLaunchLinks = () => {
  return [
    {
      ...ttwCampaignNavigation,
      launchChecklistProgress: get(settingsStore),
    },
  ];
};

const ttwNavigation = (): TtwNavigationItem[] => {
  const companyID = get(currentCompanyId);
  const campaign = get(currentCampaign);

  if (campaign.id === undefined || companyID === undefined) {
    return [];
  }

  switch (campaign.state) {
    case CampaignState.DRAFT:
      return getPreLaunchLinks();
    case CampaignState.LAUNCHED:
    case CampaignState.CLOSED:
      return getPostLaunchLinks(campaign, companyID);
    default:
      return [];
  }
};

const getEntitySpecificLinks = (entityType: string, entityID: number) => {
  if (entityType === 'companies') return getCompanyLinks(entityID);
  if (entityType === 'enterprises') return getEnterpriseLinks(entityID);
  return [];
};

export const getPrimaryNavLinks = (entityType: string, entityID: number) => {
  if (!VALID_ENTITY_TYPES.includes(entityType)) {
    return [
      {
        options: [STATIC_LINKS.home],
      },
    ];
  }

  return [
    {
      options: [
        STATIC_LINKS.home,
        getDealsLink(entityType, entityID),
        ...getEntitySpecificLinks(entityType, entityID),
        ...ttwNavigation(),
      ],
    },
  ];
};

const prepareRecentlyViewedLinks = recentlyViewedItems => ({
  label: 'Recently Viewed',
  options: recentlyViewedItems.map(
    (item: ViewHistoryItem) => item.navigationProps
  ),
});

export const isCompanyAdmin = (companyId: number) => {
  const user = get(currentUser);
  const companyPrivileges = user?.companyPrivileges;

  if (get(wholeContext)?.default?.type !== 'Company') return false;
  if (user.dmAdmin) return true;
  if (!companyPrivileges) return false;

  return companyPrivileges.find(
    (privilege: CompanyPrivilege) => privilege.companyId === companyId
  )?.admin;
};

const isValidContext = selectedContext =>
  selectedContext && AVAILABLE_CONTEXTS.includes(selectedContext.type);

export const getNavigationLinks = async selectedContext => {
  if (!isValidContext(selectedContext)) {
    return [];
  }

  const primaryLinks = getPrimaryNavLinks(
    entityNameForURL(selectedContext.type),
    selectedContext.id
  );

  try {
    const recentlyViewedItems: ViewHistoryItem[] =
      await viewHistoryItems.fetchViewHistoryItems();
    return recentlyViewedItems.length > 0
      ? primaryLinks.concat(prepareRecentlyViewedLinks(recentlyViewedItems))
      : primaryLinks;
  } catch (_error) {
    return primaryLinks;
  }
};

export const findPrimaryNavOption = (navLinks, label) => {
  for (const group of navLinks) {
    const option = group.options?.find(option => option.label === label);
    if (option) return option;
  }

  return;
};

export const findSecondaryNavOption = (primaryNavOption, label) => {
  if (!('groups' in primaryNavOption)) return;

  for (const group of primaryNavOption.groups) {
    const option = group.options?.find(option => option.label === label);
    if (option) return option;
  }

  if ('launchChecklistProgress' in primaryNavOption) {
    for (const section of primaryNavOption.launchChecklistProgress) {
      const option = section.steps?.find(step => step.label === label);
      if (option) return option;
    }
  }

  return;
};

export const getCampaignOrDealFromPathname = (pathname: string) => {
  const pathParts = pathname.split('/');
  const indexOfCampaign = pathParts.indexOf('campaigns');
  const indexOfDeal = pathParts.indexOf('deals');

  let type;
  let id;

  if (indexOfCampaign !== -1) {
    type = 'ttw_campaign';
    id = pathParts[indexOfCampaign + 1];
  } else if (indexOfDeal !== -1) {
    type = 'deal';
    id = pathParts[indexOfDeal + 1];
  }

  if (!type || !id) return null;

  return {type, id};
};

export const getDealPrimaryNavLabel = (path: string): string => {
  let navLabel = 'Deals';
  const item = getCampaignOrDealFromPathname(path);
  if (item?.type !== 'deal' || !item?.id) {
    return navLabel;
  }

  const dealFromHistory = get(viewHistoryItems).find(
    (historyItem: ViewHistoryItem) =>
      `${historyItem.id}` === item.id && historyItem.type === 'deal'
  );
  if (!dealFromHistory) {
    return navLabel;
  }

  const navProps = dealFromHistory?.navigationProps as
    | PrimaryNavOption
    | undefined;

  if (navProps?.label) {
    navLabel = navProps.label;
  }

  return navLabel;
};

export const getDealSecondaryNavLabel = (path: string): string | null => {
  const segments = path.split('/').filter(Boolean);
  const sectionSegment = segments[3];

  if (sectionSegment && DEAL_PATH_TO_NAV_LABEL[sectionSegment]) {
    return DEAL_PATH_TO_NAV_LABEL[sectionSegment];
  }

  return null;
};

const entityNameForURL = (selectedType: string): string | null => {
  switch (selectedType) {
    case 'Enterprise':
      return 'enterprises';
    case 'Company':
      return 'companies';
    case 'Team Member':
    case 'Broker':
    case 'Verifier':
      return 'individual';
    default:
      return null;
  }
};

export const getHeaderNavLinks = (): Array<{
  name: string;
  icon: IconProps['name'];
  href?: string;
  subMenu?: Array<{name: string; href: string}>;
}> => [
  {
    name: 'Profile settings',
    icon: 'tune',
    href: new URL(
      `profile/basics?modal_origin=${window.location.pathname}`,
      originURL
    ).toString(),
  },
  {
    name: 'About DealMaker',
    icon: 'assignment',
    subMenu: [
      {
        name: 'Terms of service',
        href: 'https://www.dealmaker.tech/terms',
      },
      {
        name: 'Privacy policy',
        href: 'https://www.dealmaker.tech/privacy',
      },
      {
        name: 'Cookies',
        href: 'https://www.dealmaker.tech/cookies',
      },
      {
        name: 'Security',
        href: 'https://www.dealmaker.tech/security',
      },
    ],
  },
  {
    name: 'Data exports',
    icon: 'export_notes',
    href: new URL('exports', originURL).toString(),
  },
  {
    name: 'Integrations',
    icon: 'grid_view',
    href: new URL('developer/applications', originURL).toString(),
  },
];
