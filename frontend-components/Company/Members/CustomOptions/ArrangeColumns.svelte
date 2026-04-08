<script lang="ts">
  import {onMount} from 'svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import DragAndDropList from 'Components/Common/DragDroptList/DragDropList.svelte';
  import type {SvelteComponentTyped} from 'svelte';
  import type {Columns} from 'Store/common/ColumnArrangementStore';
  import {columnsArrangementStore} from 'Store/common/ColumnArrangementStore';
  import {
    COLUMNSOPTIONS,
    DEFAULTCOLUMNS,
  } from 'Utility/companies/members/membersTableUtility';

  export let isOpen: boolean = false;

  onMount(async () => {
    await columnsArrangementStore.getColumnArrangement('members');
    if ($columnsArrangementStore.length === 0) {
      $columnsArrangementStore = DEFAULTCOLUMNS;
    }
  });

  let list: Columns[] = [];
  $: {
    list = $columnsArrangementStore;
  }

  let modalEl: SvelteComponentTyped;
  let enableAddButton = true;
  const mandatoryColumns = ['Name'];

  const toggleModal = (state: boolean): void => {
    isOpen = state;
    modalEl.toggleNoScroll();
  };

  const cancel = (): void => {
    list = $columnsArrangementStore;
    toggleModal(false);
  };

  const save = async (): Promise<void> => {
    list = list.filter(({label}) => label);
    await columnsArrangementStore.saveColumnArrangement(list, 'members');
    toggleModal(false);
  };

  const onAddColumn = (): void => {
    const newId = list.reduce((max, {id}) => Math.max(max, id), 0) + 1;
    list = [...list, {id: newId, label: '', key: `${newId}`, type: ''}];
  };

  const onRemoveColumn = (event: CustomEvent): void => {
    list = list.filter(({id}) => id !== event.detail);
  };

  const onChange = (event: CustomEvent): void => {
    const {index, key, label, type} = event.detail;
    const indexOfKey = list.findIndex(({key: keyInList}) => keyInList === key);
    if (indexOfKey !== -1) {
      const [first, second] = [list[indexOfKey], list[index]];
      list[indexOfKey] = second;
      list[index] = first;
    } else {
      list[index].key = key;
      list[index].label = label;
      list[index].type = type;
    }
  };

  $: {
    list.length >= 10 ? (enableAddButton = false) : (enableAddButton = true);
  }
</script>

<Modal
  centered
  large
  {isOpen}
  close={() => toggleModal(false)}
  class="text-left"
  bind:this={modalEl}
>
  <div slot="title">
    <div>
      <div class="main-title">Edit Columns</div>
      <div class="sub-title">
        Choose which columns are shown in the Contact table.
      </div>
    </div>
  </div>
  <div slot="content">
    <DragAndDropList
      bind:list
      {COLUMNSOPTIONS}
      {mandatoryColumns}
      on:addColumn={onAddColumn}
      on:removeColumn={onRemoveColumn}
      on:change={onChange}
      bind:enableAddButton
    />
  </div>
  <div slot="footer">
    <button
      type="button"
      class="btn btn-outline-primary"
      on:click={() => cancel()}>Cancel</button
    >
    <button type="button" class="btn btn-primary" on:click={() => save()}
      >Save</button
    >
  </div>
</Modal>

<style lang="postcss">
  .main-title {
    font-size: 1.125rem;
    font-weight: 500;
    margin-bottom: 0.5rem;
  }

  .sub-title {
    font-size: 0.725rem;
    font-weight: 400;
    margin-bottom: 0.5rem;
    color: #667085;
  }
</style>
