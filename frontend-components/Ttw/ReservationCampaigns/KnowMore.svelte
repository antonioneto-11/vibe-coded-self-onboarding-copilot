<script lang="ts">
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import Carousel from 'Components/Common/Carousel/Carousel.svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import {type CarouselItem} from 'Types/common/carouselType';
  import {carouselItems} from 'Utility/ttw/campaignUtility';

  export let openKnowMore: boolean = false;

  const items: CarouselItem[] = carouselItems;
</script>

<CatalystApp>
  <div class="know-more-modal" data-testid="know-more-modal">
    <Modal
      bind:open={openKnowMore}
      size="md"
      data-testid="know-more-modal"
      title="Campaigns"
      bodyClass="overflow-y-visible"
      overflow="visible"
    >
      <div slot="sub_header" data-testid="know-more-sub-header">
        How to guide for using campaigns to extract the most out of it.
      </div>
      <div slot="body">
        <Carousel {items} />
      </div>
    </Modal>
  </div>
</CatalystApp>

<style>
  .know-more-modal {
    & :global(.title-modal) {
      font-size: 1.5rem;
      font-weight: 500;
      line-height: 2rem;
      color: #475467;
    }
  }
</style>
