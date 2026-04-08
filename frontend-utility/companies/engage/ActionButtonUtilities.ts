import {get, writable} from 'svelte/store';
import {alerts} from 'Store/globalStore';
import {membersFilterStore} from 'Store/engage/issuer/ShareholdersStore';
import type {ModalAction, BulkActionType} from 'Types/Engage/ActionButtonTypes';
import type {Portal} from 'Store/companiesStore';
import {companyFlags, currentCompany} from 'Store/companiesStore';
import {invitationEmailStore} from 'Store/engage/issuer/Member/InvitationEmailStore';

export const defaultAction: ModalAction = {
  eventName: '',
  message: '',
  description: '',
  buttonName: '',
  buttonColor: '',
  show: false,
};

export const confirmationModalStore = writable<ModalAction>(defaultAction);
export const showEditTagsModal = writable<boolean>(false);
export const showInvitationReminderModal = writable<boolean>(false);

export const closeModal = () => {
  confirmationModalStore.set(defaultAction);
};

const removeAction = (length: number): ModalAction => {
  return {
    eventName: 'delete',
    message: `Removing ${length} Members`,
    description:
      "You're about to remove members from your member table, please click confirm removal below",
    buttonName: 'Confirm Removal',
    buttonColor: '#b42318',
  };
};

const addToCampaignAction = (length: number): ModalAction => {
  return {
    eventName: 'addToCampaign',
    message: `Adding ${length} Members to Campaign`,
    description:
      "You're about to add these contacts to your Reservation Campaign. They will be notified by email if your introduction email has been enabled.",
    buttonName: 'Continue',
    buttonColor: '#2e9990',
  };
};

const addToOfferingAction = (length: number, deal: Portal): ModalAction => {
  return {
    eventName: 'addToOffering',
    message: `Adding ${length} Members to Offering`,
    description: `You're about to add ${length} contacts to your offering ${deal.title}. They will be receive an invitation email that allows them to turn their reservation into investments.`,
    buttonName: 'Continue',
    buttonColor: '#2e9990',
    dealId: deal.id,
  };
};

const bulkCreatePostAction = (length: number): ModalAction => {
  return {
    eventName: 'bulkCreatePost',
    message: `Bulk selecting ${length} Members for Email Creation`,
    description:
      'You are about to be redirected to the Compose Email page with the selected members as recipients. Do you want to proceed?',
    buttonName: 'Continue',
    buttonColor: '#2e9990',
  };
};

const setModalAction = (eventName: string, deal?: Portal): void => {
  const length = get(membersFilterStore).length;

  switch (eventName) {
    case 'delete':
      confirmationModalStore.set(removeAction(length));
      break;
    case 'addToCampaign':
      confirmationModalStore.set(addToCampaignAction(length));
      break;
    case 'addToOffering':
      confirmationModalStore.set(addToOfferingAction(length, deal));
      break;
    case 'bulkCreatePost':
      confirmationModalStore.set(bulkCreatePostAction(length));
      break;
    default:
      confirmationModalStore.set(defaultAction);
      alerts.add('danger', `Unknown event name: ${eventName}`);
  }
};

const openConfirmationModal = (action: string, event?: CustomEvent): void => {
  setModalAction(action, event?.detail);
  confirmationModalStore.set({...get(confirmationModalStore), show: true});
};

const openEditTagsModal = (): void => {
  showEditTagsModal.set(true);
};

const openInvitationReminderModal = async (): Promise<void> => {
  await invitationEmailStore.getTemplateEmail(get(currentCompany).id, true);
  showInvitationReminderModal.set(true);
};

export const bulkActionsUtility = (): BulkActionType[] => {
  const baseActions = [
    {
      id: 'add-to-campaign-button',
      name: 'Add to Reservation Campaign',
      onClick: () => openConfirmationModal('addToCampaign'),
      modalId: 'confirmation-modal',
    },
    {
      id: 'add-to-offering',
      name: 'Add to Offering',
      onClick: (event: CustomEvent) =>
        openConfirmationModal('addToOffering', event),
      modalId: 'confirmation-modal',
    },
    {
      id: 'bulk-create-post',
      name: 'Bulk create Email Post',
      onClick: (event: CustomEvent) =>
        openConfirmationModal('bulkCreatePost', event),
      modalId: 'confirmation-modal',
    },
    {
      id: 'edit-button',
      name: 'Edit tags',
      onClick: () => openEditTagsModal(),
      modalId: 'modal-wrapper',
    },
    {
      id: 'remove-button',
      name: 'Remove',
      onClick: () => openConfirmationModal('delete'),
      modalId: 'confirmation-modal',
    },
  ];

  if (get(companyFlags).invitationReminderEmailEnabled) {
    baseActions.unshift({
      id: 'send-invitation-reminder',
      name: 'Send Invitation Reminder Email',
      onClick: openInvitationReminderModal,
      modalId: 'confirmation-modal',
    });
  }

  return baseActions;
};
