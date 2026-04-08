<script lang="ts">
  import {onMount} from 'svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import DragAndDropList from 'Components/Common/DragDroptList/DragDropList.svelte';
  import type {SvelteComponent} from 'svelte';
  import type {Columns} from 'Store/common/ColumnArrangementStore';
  import {columnsArrangementStore} from 'Store/common/ColumnArrangementStore';

  export let isOpen: boolean = false;
  export let tableName: string = 'contact-table';
  export let COLUMNSOPTIONS: Columns[] = [];
  export let DEFAULTCOLUMNS: Columns[] = [];
  export let maxColumns: number = 10;
  export let mandatoryColumns = [];

  onMount(async () => {
    await columnsArrangementStore.getColumnArrangement(tableName);

    if ($columnsArrangementStore.length === 0) {
      $columnsArrangementStore = DEFAULTCOLUMNS;
    }
  });

  $: {
    $columnsArrangementStore = $columnsArrangementStore
      .map((column: Columns) => {
        const index = COLUMNSOPTIONS.findIndex(item => item.key === column.key);
        if (index !== -1) {
          return {
            ...column,
            label: COLUMNSOPTIONS[index].label,
            allowedValues: COLUMNSOPTIONS[index]?.allowedValues,
          };
        } else {
          return null;
        }
      })
      .filter(item => item !== null);
  }

  let list: Columns[] = [];
  $: {
    list = $columnsArrangementStore.filter(
      ({label}) => !mandatoryColumns.includes(label)
    );
  }

  let modalEl: SvelteComponent;
  let enableAddButton = true;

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
    await columnsArrangementStore.saveColumnArrangement(list, tableName);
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
    list.length >= maxColumns
      ? (enableAddButton = false)
      : (enableAddButton = true);
  }

  const moveableColumns = COLUMNSOPTIONS.filter(
    ({label}) => !mandatoryColumns.includes(label)
  );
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
      <div class="main-title" data-testid="table-columns-title">
        Edit Columns
      </div>
      <div class="sub-title">
        Choose which columns are shown in the Member table.
      </div>
    </div>
  </div>
  <div slot="content" data-testid="table-columns-content">
    <DragAndDropList
      {list}
      COLUMNSOPTIONS={moveableColumns}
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
    <button
      type="button"
      class="btn btn-primary"
      on:click={() => save()}
      data-testid="table-save-columns">Save</button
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
