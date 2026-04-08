import type {
  ContactTableResponse,
  ContactTableParams,
  Contact,
  ReservationIdsResponse,
} from 'Types/Company/contactType';
import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {get} from 'svelte/store';
import type {Portal} from 'Store/companiesStore';
import {currentCompany} from 'Store/companiesStore';
import {alertStore} from 'Store/LocalAlertStore';
import {camelizeKeys, snakeCaseKeys} from 'Utility/commons/transformKeys';
import {snakeCase} from 'lodash';
import type {Columns} from 'Store/common/ColumnArrangementStore';
import {columnsArrangementStore} from 'Store/common/ColumnArrangementStore';
import type {GroupedFilter, Filter} from 'Store/common/AdvancedFiltersStore';
import {
  advancedFiltersStore,
  advancedFiltersByField,
} from 'Store/common/AdvancedFiltersStore';
import {
  contactTableCountStore,
  selectedContactStore,
} from 'Store/company/contactStore';
import {exportGenerator} from 'Utility/exportTable/generator';
import {confirmationModalStore} from 'Utility/companies/engage/ActionButtonUtilities';
import type {ModalAction} from 'Types/Engage/ActionButtonTypes';
import {alerts} from 'Store/globalStore';

export const rangeConditions = ['on', 'between'];

export const optionalUtmColumns = [
  'utmContent',
  'utmTerm',
  'utmCustom',
  'utmFullString',
];

export const reservationStatusLabels = {
  contact: 'Lead',
  reservation_amount: 'Incomplete',
  complete: 'Reserved',
  pre_lead: 'New Invite',
};

export const reservationStatusOptions = [
  {key: '0', label: 'Lead'},
  {key: '1', label: 'Incomplete'},
  {key: '2', label: 'Reserved'},
  {key: '3', label: 'New Invite'},
];

export const COLUMNSOPTIONS: Columns[] = [
  {id: 0, key: 'id', label: 'ID', type: 'number', presentation: 'number'},
  {id: 1, key: 'name', label: 'Name', type: 'text', presentation: 'text'},
  {id: 2, key: 'email', label: 'Email', type: 'text', presentation: 'text'},
  {id: 4, key: 'tags', label: 'Tags', type: 'text', presentation: 'badge'},
  {
    id: 5,
    key: 'reservationCampaign',
    label: 'Reservation Campaign',
    type: 'text',
    presentation: 'badge',
  },
  {
    id: 6,
    key: 'reservationAmount',
    label: 'Reservation Amount',
    type: 'numberWithRange',
    presentation: 'money',
  },
  {
    id: 7,
    key: 'reservationStatus',
    label: 'Reservation Status',
    type: 'tag',
    presentation: 'badge',
    allowedValues: reservationStatusOptions,
  },
  {
    id: 8,
    key: 'utm',
    label: 'UTM',
    type: 'text',
    presentation: 'badge',
  },
  {
    id: 9,
    key: 'utmSource',
    label: 'UTM Source',
    type: 'text',
    presentation: 'badge',
  },
  {
    id: 10,
    key: 'utmMedium',
    label: 'UTM Medium',
    type: 'text',
    presentation: 'badge',
  },
  {
    id: 11,
    key: 'utmCampaign',
    label: 'UTM Campaign',
    type: 'text',
    presentation: 'badge',
  },
  {
    id: 12,
    key: 'utmTerm',
    label: 'UTM Term',
    type: 'text',
    presentation: 'badge',
  },
  {
    id: 13,
    key: 'utmContent',
    label: 'UTM Content',
    type: 'text',
    presentation: 'badge',
  },
  {
    id: 14,
    key: 'utmCustom',
    label: 'UTM Custom',
    type: 'text',
    presentation: 'badge',
  },
  {
    id: 15,
    key: 'utmFullString',
    label: 'UTM Full string',
    type: 'text',
    presentation: 'text',
  },
  {
    id: 16,
    key: 'dateReserved',
    label: 'Date Reserved',
    type: 'date',
    presentation: 'date',
  },
  {
    id: 17,
    key: 'dateReservedUpdated',
    label: 'Date Updated',
    type: 'date',
    presentation: 'date',
  },
  {
    id: 18,
    key: 'addedToOffering',
    label: 'Added To Offering',
    type: 'text',
    presentation: 'text',
  },
  {
    id: 19,
    key: 'dateAdded',
    label: 'Date Added',
    type: 'date',
    presentation: 'date',
  },
  {
    id: 20,
    key: 'country',
    label: 'Country',
    type: 'country',
    presentation: 'country',
  },
];

export const DEFAULTCOLUMNS: Columns[] = COLUMNSOPTIONS.filter(
  column => !optionalUtmColumns.includes(column.key)
);

export const reservationsTab = {
  label: 'Reservations',
  value: 'reservations',
  icon: 'Community',
};

export const gtmTab = {
  label: 'GTM',
  value: 'gtm',
};

const addToOfferingAction = (deal: Portal): ModalAction => {
  const length = get(selectedContactStore).length;

  return {
    eventName: 'addToOffering',
    message: `Adding ${length} Reservation(s) to Offering`,
    description: `You're about to add ${length} contacts to your offering ${deal.title}. They will be receive an invitation email that allows them to turn their reservation into investments.`,
    buttonName: 'Continue',
    buttonColor: '#2e9990',
    show: true,
    dealId: deal.id,
  };
};

const removeAction = (): ModalAction => {
  const length = get(selectedContactStore).length;

  return {
    eventName: 'delete',
    message: `Remove ${length} Members`,
    description:
      "You're about to remove members from your reservation table, please click confirm removal below",
    buttonName: 'Confirm Removal',
    buttonColor: '#b42318',
    show: true,
  };
};

const openConfirmationModal = (action: string, event?: CustomEvent): void => {
  switch (action) {
    case 'delete':
      confirmationModalStore.set(removeAction());
      break;
    case 'addToOffering':
      confirmationModalStore.set(addToOfferingAction(event?.detail));
      break;
  }
};

export const actions = [
  {
    id: 'add-to-offering',
    name: 'Add to Offering',
    onClick: (event: CustomEvent) =>
      openConfirmationModal('addToOffering', event),
    modalId: 'confirmation-modal',
  },
  {
    id: 'send-email-to-reservations',
    name: 'Send Email',
    onClick: () =>
      confirmationModalStore.set({
        eventName: 'sendEmailToReservations',
        show: false,
      }),
    modalId: null,
  },
  {
    id: 'remove-button',
    name: 'Remove',
    onClick: () => openConfirmationModal('delete'),
    modalId: 'confirmation-modal',
  },
];

export const getContactTable = async (
  params?: ContactTableParams
): Promise<ContactTableResponse> => {
  try {
    params = {
      ...params,
      filters: get(advancedFiltersByField),
    };
    const snakeCaseParams = snakeCaseKeys(params);
    const response = camelizeKeys(
      await api.postJson(
        ApiTarget.V1,
        `companies/${get(currentCompany).id}/contact_table`,
        snakeCaseParams
      )
    ) as ContactTableResponse;
    return response;
  } catch {
    alertStore.setAlert({
      message: 'Error fetching contact table',
      type: 'danger',
    });
    return {reservations: [], total: 0};
  }
};

export const getReservationIds = async (): Promise<void> => {
  try {
    const response = camelizeKeys(
      await api.getJson<ReservationIdsResponse>(
        ApiTarget.V1,
        `companies/${
          get(currentCompany).id
        }/ttw/reservations/get_reservations_ids`
      )
    );

    if (response) {
      selectedContactStore.set(response.reservationsIds);
    } else {
      throw new Error('Failed to fetch reservations');
    }
  } catch (error) {
    alertStore.setAlert({
      message: error,
      type: 'danger',
    });
  }
};

export const removeBulkReservations = async (
  reservationIds: number[]
): Promise<void> => {
  try {
    const snakeCaseParams = snakeCaseKeys({reservationIds});
    const response = await api.postJson(
      ApiTarget.V1,
      `companies/${
        get(currentCompany).id
      }/campaign/bulk_actions/delete_reservations`,
      snakeCaseParams
    );

    if (response === 200) {
      alerts.add('success', 'Reservations removed successfully');
    } else {
      alerts.add('danger', 'Error removing reservations');
    }
  } catch {
    alerts.add('danger', 'Error removing reservations');
  }
};

export const buildContactTableFilters = (
  filtersList: Filter[]
): GroupedFilter[] => {
  let groupedFilters = [];
  let computedConditions = [];

  filtersList.forEach(filter => {
    const {name, condition} = filter;
    const filterType: string = advancedFiltersStore.getType(
      get(columnsArrangementStore),
      filter.name
    );
    const dateType = filterType === 'date';
    let value = filter.value;

    if (value) {
      value = dateType && condition === '>' ? `${value} 23:59:59` : value;
      const computedFilterValue = calculateFilterValue(filter, condition);
      const field = snakeCase(name);
      let filterIndex = getFilterIndex(groupedFilters, field);

      if (rangeConditions.includes(condition)) {
        computedConditions = ['>=', '<='];
      } else {
        computedConditions = [condition];
      }

      // Initialize filter when it is provided for the first time
      if (filterIndex === -1) {
        groupedFilters = [...groupedFilters, {field, conditions: []}];
        filterIndex = getFilterIndex(groupedFilters, field);
      }

      addFilterCondition(
        groupedFilters[filterIndex],
        computedConditions,
        value,
        computedFilterValue
      );
    }
  });

  return groupedFilters;
};

export const calculateFilterValue = (
  filter: Filter,
  condition: string
): string => {
  const filterType: string = advancedFiltersStore.getType(
    get(columnsArrangementStore),
    filter.name
  );
  let filterValue: string;

  if (condition === 'between') {
    filterValue = filter.rangeValue;
  } else {
    filterValue = filter.value;
  }

  return filterType === 'date' ? `${filterValue} 23:59:59` : filterValue;
};

export const getFilterIndex = (
  filters: GroupedFilter[],
  field: string
): number => {
  return filters.findIndex(filter => filter?.field === field);
};

export const addFilterCondition = (
  filter: GroupedFilter,
  conditionsList: string[],
  value: string,
  rangeValue: string
) => {
  conditionsList.forEach((condition, index) => {
    filter.conditions.push({
      condition: condition,
      value: index === 0 ? value : rangeValue,
    });
  });
};

export const exportContacts = async (
  type,
  filtered,
  labels,
  keys
): Promise<void> => {
  try {
    const filteredIds = filtered ? get(selectedContactStore) : [];
    const columnsKeys = ['name', ...keys];
    const columnsLabel = ['Name', ...labels];

    const params = snakeCaseKeys({
      page: 1,
      perPage: get(contactTableCountStore),
      filteredIds,
    });

    const response = camelizeKeys(
      await api.postJson(
        ApiTarget.V1,
        `companies/${get(currentCompany).id}/contact_table`,
        params
      )
    ) as ContactTableResponse;

    const tableData: Array<Contact> = response.reservations;
    const time = new Date().getTime();

    tableData.forEach(row => {
      Object.keys(row).forEach(key => {
        if (Array.isArray(row[key])) {
          row[key] = row[key].map(item => item.label || item).join('-');
        }
        if (row[key] === null) {
          row[key] = '-';
        }
        if (!columnsKeys.includes(key)) {
          delete row[key];
        }
      });
    });

    exportGenerator(
      tableData,
      columnsKeys,
      columnsLabel,
      `reservation_${get(currentCompany).id}-${time}`,
      type
    );
  } catch {
    alertStore.setAlert({
      message: 'Error exporting contact table',
      type: 'danger',
    });
  }
};

export const dismissTtwFunneling = async (): Promise<void> => {
  try {
    const url = `companies/${get(currentCompany).id}/dismiss_ttw_funnel`;

    await api.patchJson(ApiTarget.V1, url);
  } catch (_error) {
    alertStore.setAlert({
      type: 'danger',
      message: 'Something went wrong dismissing Testing the waters notice',
    });
  }
};

export const sendEmailToReservations = async (
  reservationIds: number[],
  subject: string,
  htmlContent: string
): Promise<void> => {
  try {
    const url = `companies/${
      get(currentCompany).id
    }/ttw/reservations/bulk_send_email`;

    const params = snakeCaseKeys({reservationIds, subject, htmlContent});

    const response = await api.postJson(ApiTarget.V1, url, params);

    if (response) {
      alertStore.setAlert({
        type: 'success',
        message: 'Email sent successfully to selected reservations',
      });
    } else {
      throw new Error(
        'Something went wrong sending email to selected reservations'
      );
    }
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: error,
    });
  }
};
