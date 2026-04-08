<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {ButtonGroup} from 'flowbite-svelte';
  import {Icon} from 'Catalyst/components/Icon';
  import {cn} from 'Catalyst/cn';
  import {type PaginationProps, paginationTvProps} from '.';
  import PaginationButton from './Components/PaginationButton/PaginationButton.svelte';
  import {
    paginationItemVariantsSequenceLastItemIconGlyph,
    paginationItemSlotsIconDensity,
    paginationItemVariantsSequenceFirstItemIconGlyph,
  } from 'Catalyst/tokens/output/pagination/pagination-item';

  type $$Props = PaginationProps;

  export let pagesCount: PaginationProps['pagesCount'];
  export let currentPage: PaginationProps['currentPage'] = 1;

  const MAX_PAGES_SHOWN = 4;
  const dispatch = createEventDispatcher();

  let pages: string[] = [];

  $: paginationTvSlots = paginationTvProps();

  $: nextButtonDisabled = currentPage >= pagesCount;
  $: previousButtonDisabled = currentPage <= 1;

  $: klass = $$restProps.class;
  $: {
    if (pagesCount <= MAX_PAGES_SHOWN) {
      pages = Array.from({length: pagesCount}, (_, i) => i + 1).map(String);
    } else {
      if (currentPage <= 3) {
        pages = [1, 2, 3, '...', pagesCount].map(String);
      } else if (currentPage >= pagesCount - 2) {
        pages = [1, '...', pagesCount - 2, pagesCount - 1, pagesCount].map(
          String
        );
      } else {
        pages = [1, '...', currentPage, '...', pagesCount].map(String);
      }
    }
  }

  const setCurrentPage = (page: number) => {
    currentPage = page;

    dispatch('change', {page});
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };

  const handlePreviousClick = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextClick = () => {
    if (currentPage < pagesCount) {
      setCurrentPage(currentPage + 1);
    }
  };
</script>

<ButtonGroup
  class={cn(paginationTvSlots.base(), klass)}
  data-testid="pagination-button-group"
>
  <PaginationButton
    type="arrowLeft"
    on:click={handlePreviousClick}
    disabled={previousButtonDisabled}
  >
    <Icon
      name={paginationItemVariantsSequenceFirstItemIconGlyph}
      density={paginationItemSlotsIconDensity}
    />
  </PaginationButton>
  <div class={paginationTvSlots.divide()} />
  {#each pages as page}
    {@const selected = page === currentPage.toString()}
    {@const placeholder = page === '...'}

    <PaginationButton
      {selected}
      type={placeholder ? 'placeholder' : 'default'}
      on:click={() => (placeholder ? null : handlePageClick(parseInt(page)))}
    >
      {page}
    </PaginationButton>
    <div class={paginationTvSlots.divide()} />
  {/each}
  <PaginationButton
    type="arrowRight"
    on:click={handleNextClick}
    disabled={nextButtonDisabled}
  >
    <Icon
      name={paginationItemVariantsSequenceLastItemIconGlyph}
      density={paginationItemSlotsIconDensity}
    />
  </PaginationButton>
</ButtonGroup>
