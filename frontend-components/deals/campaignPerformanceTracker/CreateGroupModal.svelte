<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import DateInputV2 from 'Catalyst/components/DateInput/DateInputV2.svelte';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import SelectInput from 'Catalyst/components/SelectInput/SelectInput.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import ValidationMessage from 'Components/Common/FormManager/ValidationMessage.svelte';
  import {importCampaignFlowStore} from 'Store/deals/cpt/importCampaignFlowStore';
  import {alertStore} from 'Store/LocalAlertStore';
  import {createEventDispatcher} from 'svelte';
  import type {Writable} from 'svelte/store';
  import {
    createCampaignGroups,
    createGroup,
    createImportAsGroupSchema,
    moveCampaignGroups,
    testTypes,
    updateGroup,
  } from 'Utility/campaignPerformanceTracker/index';
  import type {EditGroupModalState} from 'Store/deals/cpt/editGroupModalStore';
  import type {
    GroupDataInputs,
    TestType,
    SelectedCampaignRow,
  } from 'Utility/cpt/types';
  import {ImportCampaignFlowStep, TestCategory} from 'Utility/cpt/types';

  const dispatch = createEventDispatcher();

  export let dealId: string;
  export let open: boolean = false;
  export let selectedCampaignsData: Array<SelectedCampaignRow> = [];
  export let editGroupData: Omit<EditGroupModalState, 'open'> | null = null;

  let valid: boolean = false;
  let dirty: boolean = false;
  let dataStore: Writable<GroupDataInputs>;
  let errorList: Writable<Object>;
  let loading: boolean = false;

  $: ({selectedCreativeLevel, selectedRows} = $importCampaignFlowStore);

  // Derive test category from selectedCampaignsData (all selected campaigns have same category based on validation)
  $: selectionStateCategory =
    selectedCampaignsData.length > 0
      ? (selectedCampaignsData[0].testCategory as TestCategory)
      : null;

  $: computedCreativeLevel = selectedCreativeLevel || selectionStateCategory;

  // Determine entity_value_list based on source (import flow vs action bar)
  // For action bar: use entityValue which contains the original database value
  // (AD_NAME_PLATFORM for ad_name) that can be joined correctly
  $: computedEntityValueList =
    selectedRows.length > 0
      ? selectedRows // From import flow (grouping_entity_platform or grouping_value from import table)
      : selectedCampaignsData.map(campaign => campaign.entityValue); // From action bar (entity_value from main table)

  $: schema = createImportAsGroupSchema();

  $: isEditMode = editGroupData !== null;
  $: modalTitle = isEditMode ? 'Edit group' : 'Create group';
  $: submitLabel = isEditMode ? 'Save changes' : 'Create group';

  // Pre-populate form in edit mode when modal opens
  $: if (isEditMode && open && editGroupData && dataStore) {
    dataStore.set({
      name: editGroupData.groupName,
      testType: editGroupData.testType,
      startDate: editGroupData.startDate,
      endDate: editGroupData.endDate,
      hypothesis: editGroupData.hypothesis || '',
    });
  }

  const resetForm = (): void => {
    if (dataStore) {
      dataStore.set(null);
    }
  };

  const handleDismiss = (): void => {
    resetForm();
    // Edit mode: always close directly, bypassing import flow check
    if (isEditMode) {
      open = false;
      dispatch('close');
      return;
    }
    // If opened from import flow, cancel the flow
    // If opened from action bar, just close the modal and dispatch close event
    if (
      $importCampaignFlowStore.step ===
      ImportCampaignFlowStep.CREATE_GROUP_MODAL
    ) {
      importCampaignFlowStore.cancelCreateGroup();
    } else {
      open = false;
      dispatch('close');
    }
  };

  const handleImportAsGroup = async (): Promise<void> => {
    try {
      loading = true;
      const groupId = await createGroup(dealId, {
        name: $dataStore.name,
        test_type: $dataStore.testType as TestType,
        start_date: $dataStore.startDate,
        end_date: $dataStore.endDate,
        hypothesis: $dataStore.hypothesis,
      });

      if (groupId) {
        // Determine which flow we're in: import flow vs action bar
        const isImportFlow =
          $importCampaignFlowStore.step ===
          ImportCampaignFlowStep.CREATE_GROUP_MODAL;

        let campaignCount: number;

        if (isImportFlow) {
          // Import flow: always create new campaign groups from selectedRows
          // Ignore any stale selectedCampaignsData with campaignGroupIds
          campaignCount = await createCampaignGroups(dealId, {
            group_id: groupId,
            entity_value_list: computedEntityValueList,
            test_category: computedCreativeLevel,
          });
        } else {
          // Action bar flow: move existing campaign groups to the new group
          // getSelectedCampaignsData() always sets campaignGroupId when items are selected,
          // so we always have campaign group IDs here
          const campaignGroupIds = selectedCampaignsData
            .map(c => c.campaignGroupId)
            .filter((id): id is number => id !== undefined);

          const targetGroupId = parseInt(groupId, 10);
          await moveCampaignGroups(dealId, campaignGroupIds, targetGroupId);
          campaignCount = campaignGroupIds.length;
        }

        loading = false;
        dataStore.set(null);
        alertStore.setAlert({
          message: `${campaignCount} Campaign${
            campaignCount > 1 ? 's have' : ' has'
          } been imported successfully`,
          type: 'success',
        });

        dispatch('refreshtable');

        if (
          $importCampaignFlowStore.step ===
          ImportCampaignFlowStep.CREATE_GROUP_MODAL
        ) {
          importCampaignFlowStore.completeCreateGroup();
        } else {
          open = false;
          dispatch('close');
        }
      }
      loading = false;
    } catch (error) {
      alertStore.setError(error);
      loading = false;
    }
  };

  const handleEditGroup = async (): Promise<void> => {
    if (!editGroupData?.groupId) return;
    try {
      loading = true;
      await updateGroup(dealId, editGroupData.groupId, {
        name: $dataStore.name,
        test_type: $dataStore.testType as TestType,
        start_date: $dataStore.startDate,
        end_date: $dataStore.endDate,
        hypothesis: $dataStore.hypothesis,
      });

      loading = false;
      resetForm();
      alertStore.setAlert({
        message: 'Group updated successfully',
        type: 'success',
      });
      dispatch('refreshtable');
      open = false;
      dispatch('close');
    } catch (error) {
      alertStore.setError(error);
      loading = false;
    }
  };

  const handleSubmit = async (): Promise<void> => {
    if (isEditMode) {
      await handleEditGroup();
    } else {
      await handleImportAsGroup();
    }
  };

  const handleSelect = (event: CustomEvent) => {
    dataStore.set({...$dataStore, testType: event.detail.value});
  };

  $: selectedTestTypeOption = $dataStore?.testType
    ? (testTypes.find(t => t.value === $dataStore.testType) ?? null)
    : null;

  $: disabled = !valid || (!isEditMode && !dirty);
</script>

<Modal
  {open}
  size="sm"
  title={modalTitle}
  on:close={handleDismiss}
  data-testid="create-group-modal"
>
  <div slot="body" class="min-h-[400px] p-4">
    <Form
      id="create-group-form"
      {schema}
      bind:valid
      bind:dirty
      bind:dataStore
      bind:errorList
    >
      <div class="py-1">
        <TextInput
          class="p-2"
          name="name"
          label="Group name"
          placeholder="Enter group name"
          value={$dataStore?.name}
          invalid={!!$errorList?.['name']}
          floating
        />
        <ValidationMessage name="name" />
      </div>
      <div class="py-1">
        <SelectInput
          class="p-2"
          name="testType"
          labelText="Test type"
          placeholder="Select test type"
          options={testTypes}
          value={selectedTestTypeOption}
          invalid={!!$errorList?.['testType']}
          on:select={handleSelect}
        />
        <ValidationMessage name="testType" />
      </div>
      <div class="py-1">
        <DateInputV2
          class="p-2"
          name="startDate"
          labelText="Start date"
          placeholder="Select start date"
          value={$dataStore?.startDate}
          invalid={!!$errorList?.['startDate']}
        />
        <ValidationMessage name="startDate" />
      </div>
      <div class="py-1">
        <DateInputV2
          class="p-2"
          name="endDate"
          labelText="End date"
          placeholder="Select end date"
          value={$dataStore?.endDate}
          invalid={!!$errorList?.['endDate']}
        />
        <ValidationMessage name="endDate" />
      </div>
      <div class="py-1">
        <TextInput
          class="p-2"
          name="hypothesis"
          label="Hypothesis (optional)"
          placeholder="Enter hypothesis"
          value={$dataStore?.hypothesis}
          floating
        />
      </div>
    </Form>
  </div>
  <div slot="footer">
    <Button
      label="Cancel"
      style="outlined"
      on:click={handleDismiss}
      data-testid="cancel-button"
    />
    <Button
      label={submitLabel}
      disabled={disabled || loading}
      on:click={handleSubmit}
      data-testid="create-group-button"
    />
  </div>
</Modal>
