<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Carousel} from '.';
  import {CarouselCard} from 'Catalyst/components/CarouselCard';

  export const meta = {
    title: 'Organisms/Carousel',
    component: Carousel,
  };
</script>

<script lang="ts">
  import {Button} from 'Catalyst/components/Button';

  // Static carousel data
  const staticCards = [
    {title: 'Card 1', content: 'First slide content'},
    {title: 'Card 2', content: 'Second slide content (initially selected)'},
    {title: 'Card 3', content: 'Third slide content'},
    {title: 'Card 4', content: 'Fourth slide content'},
  ];

  // Dynamic carousel data
  let dynamicCards = [
    {id: 1, title: 'Card 1', content: 'Initial content 1'},
    {id: 2, title: 'Card 2', content: 'Initial content 2'},
    {id: 3, title: 'Card 3', content: 'Initial content 3'},
    {id: 4, title: 'Card 4', content: 'Initial content 4'},
    {id: 5, title: 'Card 5', content: 'Initial content 5'},
  ];

  let nextId = 6;
  let selectedIndex = 2;

  const addCard = () => {
    dynamicCards = [
      ...dynamicCards,
      {
        id: nextId,
        title: `Card ${nextId}`,
        content: `Added card ${nextId}`,
      },
    ];
    nextId++;
  };

  const removeCard = (cardId: number) => {
    dynamicCards = dynamicCards.filter(card => card.id !== cardId);
  };

  const goToCard = (index: number) => {
    selectedIndex = index;
  };

  const goToLast = () => {
    if (dynamicCards.length > 0) {
      selectedIndex = Math.max(0, dynamicCards.length - 1);
    }
  };
</script>

<!-- Mock up to demonstrate a carousel with dynamic cards and external controls -->
<Template let:args>
  {#if args.dynamic}
    <div class="space-y-4">
      <div class="flex gap-2 items-center flex-wrap">
        <Button label="Add Card" style="filled" on:click={addCard} />
        <Button
          label="Remove Last"
          style="outlined"
          on:click={() => {
            if (dynamicCards.length > 0) {
              removeCard(dynamicCards[dynamicCards.length - 1].id);
            }
          }}
        />
        <Button
          label="Go to First"
          style="outlined"
          on:click={() => goToCard(0)}
        />
        <Button
          label="Go to Third"
          style="outlined"
          on:click={() => goToCard(2)}
        />
        <Button label="Go to Last" style="outlined" on:click={goToLast} />
        <span class="text-sm text-[var(--palettes-neutral-700)]">
          Selected: {selectedIndex + 1} / {dynamicCards.length}
        </span>
      </div>

      <Carousel bind:selectedIndex>
        {#each dynamicCards as card (card.id)}
          <CarouselCard>
            <div class="min-h-24 p-4 text-[var(--palettes-neutral-700)]">
              <div class="flex justify-between items-start">
                <div>
                  <h3 class="font-bold">{card.title}</h3>
                  <p>{card.content}</p>
                </div>
                <Button
                  label="Remove"
                  style="text"
                  size="sm"
                  on:click={() => removeCard(card.id)}
                />
              </div>
            </div>
          </CarouselCard>
        {/each}
      </Carousel>
    </div>
  {:else if args.highlighted}
    <Carousel
      maxCardWidth="18.75rem"
      minCardWidth="15rem"
      cardGap="1.5rem"
      buttonsOnEdge
      bind:selectedIndex
    >
      {#each staticCards as card}
        <CarouselCard highlightCard on:click={e => (selectedIndex = e.detail)}>
          <div class="min-h-24 p-4 text-[var(--palettes-neutral-700)]">
            <h3 class="font-bold">{card.title}</h3>
            <p>{card.content}</p>
          </div>
        </CarouselCard>
      {/each}
    </Carousel>
  {:else}
    <Carousel>
      {#each staticCards as card}
        <CarouselCard>
          <div class="min-h-24 p-4 text-[var(--palettes-neutral-700)]">
            <h3 class="font-bold">{card.title}</h3>
            <p>{card.content}</p>
          </div>
        </CarouselCard>
      {/each}
    </Carousel>
  {/if}
</Template>

<Story name="Overview" />
<Story name="Dynamic Cards" args={{dynamic: true}} />
<Story name="Highlighted Cards" args={{highlighted: true}} />
