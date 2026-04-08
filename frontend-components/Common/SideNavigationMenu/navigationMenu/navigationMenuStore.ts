import {writable} from 'svelte/store';
import type {Deal} from '../models';

export type SideNavOption = {
  primaryNavOptionLabel?: string;
  secondaryNavOptionLabel?: string;
};

export const selectedPrimaryNavLabelStore = writable<string>('Home');
export const selectedSideNavOptionStore = writable<SideNavOption>(null);
export const isPrimaryNavCollapsedStore = writable<boolean>(false);

export enum ViewHistoryType {
  CAMPAIGN = 'campaign',
}

const createNavigationMenuStore = () => {
  const {set, subscribe} = writable([]);

  const initialize = (
    deal: Deal,
    show_analytics: boolean,
    show_marketing_analytics: boolean
  ) => {
    const isDraft = deal.state === 'draft';
    const compass = {
      label: 'Compass',
      menu: [
        {
          label: 'Overview',
          path: `/deals/${deal.id}/analytics#overview`,
        },
        {
          label: 'Investor ranking',
          path: `/deals/${deal.id}/analytics#investorRanking`,
        },
        {
          label: 'Investor progress',
          path: `/deals/${deal.id}/analytics#investorProgress`,
        },
        {
          label: 'Payments',
          path: `/deals/${deal.id}/analytics#payments`,
        },
        ...(show_marketing_analytics
          ? [
              {
                label: 'Marketing overview',
                path: `/deals/${deal.id}/analytics#marketingOverview`,
              },
              {
                label: 'Marketing location demographics',
                path: `/deals/${deal.id}/analytics#marketingLocationDemographics`,
              },
              {
                label: 'Marketing age demographics',
                path: `/deals/${deal.id}/analytics#marketingAgeDemographics`,
              },
              {
                label: 'Ad channel breakdown',
                path: `/deals/${deal.id}/analytics#adChannelBreakdown`,
              },
              {
                label: 'Daily view',
                path: `/deals/${deal.id}/analytics#dailyView`,
              },
            ]
          : [
              {
                label: 'Demographics',
                path: `/deals/${deal.id}/analytics#demographics`,
              },
              {
                label: 'Tags',
                path: `/deals/${deal.id}/analytics#tags`,
              },
            ]),
      ],
    };
    const advancedSettings = {
      label: 'Advanced settings',
      menu: [
        {label: 'General', path: `/deals/${deal.id}/settings/edit`},
        {
          label: 'Appearance',
          path: `/deals/${deal.id}/settings/appearances/edit`,
        },
        {
          label: 'Emails',
          menu: [
            {
              label: 'Global',
              path: `/deals/${deal.id}/settings/email_message_overrides/edit#emails-global`,
            },
            {
              label: 'Invitation emails',
              path: `/deals/${deal.id}/settings/email_message_overrides/edit#invitation`,
            },
            {
              label: 'Reminder emails',
              path: `/deals/${deal.id}/settings/email_message_overrides/edit#payment-confirmation`,
            },
            {
              label: 'Payment confirmation emails',
              path: `/deals/${deal.id}/settings/email_message_overrides/edit#payment-reminder`,
            },
            {
              label: 'Acceptance emails',
              path: `/deals/${deal.id}/settings/email_message_overrides/edit#acceptance`,
            },
          ],
        },
        {
          label: 'Landing pages',
          menu: [
            {
              label: 'Invitation',
              path: `/deals/${deal.id}/settings/landing_page_overrides/edit#invitation`,
            },
            {
              label: 'Direct invite',
              path: `/deals/${deal.id}/settings/landing_page_overrides/edit#direct-invite`,
            },
          ],
        },
        {
          label: 'Analytics',
          path: `/deals/${deal.id}/settings/analytics/edit`,
        },
        {
          label: 'Campaigns',
          path: `/deals/${deal.id}/settings/campaigns`,
        },
        {
          label: 'Payment settings',
          path: `/deals/${deal.id}/settings/payment_settings/edit`,
        },
        {
          label: 'Deal closing',
          path: `/deals/${deal.id}/settings/deal_closing_processes/edit`,
        },
        {
          label: 'Price changes',
          path: `/deals/${deal.id}/settings/price_changes/edit`,
        },
      ],
    };

    const menu = isDraft
      ? [advancedSettings]
      : [
          {label: 'Overview', path: `/deals/${deal.id}/agreement/edit`},
          {label: 'Investors', path: `/deals/${deal.id}/investors`},
          {label: 'Team', path: `/deals/${deal.id}/team`},
          {label: 'Payment', path: `/deals/${deal.id}/payment_methods`},
          {label: 'Progress', path: `/deals/${deal.id}/progress`},
          advancedSettings,
        ];

    if (show_analytics) {
      menu.push(compass);
    }

    set(menu);
  };

  return {
    subscribe,
    initialize,
  };
};

export const navigationMenuStore = createNavigationMenuStore();
