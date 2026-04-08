<script lang="ts">
  import {onMount} from 'svelte';

  export let logo: string = '';
  export let banner: string = '';
  export let companyName: string = '';
  export let companyDescription: string = '';

  let classTruncate: string = 'truncate';
  let textTruncate: string = 'view more';
  let backgroundContainer: HTMLElement;
  let bannerImage: HTMLImageElement;

  // Initial header banner height in rems
  const initialBannerHeight: number = 12.5;

  const viewMore = () => {
    if (classTruncate === 'full') {
      classTruncate = 'truncate';
      textTruncate = 'view more';
    } else {
      classTruncate = 'full';
      textTruncate = 'view less';
    }
  };

  const scaleBackgroundContainer = new ResizeObserver(entries => {
    const rect = entries[0].contentRect;

    if (
      backgroundContainer &&
      rect.height !== 0 &&
      rect.height <= initialBannerHeight * 16
    ) {
      backgroundContainer.style.height = `${rect.height / 16}rem`;
    } else if (backgroundContainer) {
      backgroundContainer.style.height = `${initialBannerHeight}rem`;
    }
  });

  onMount(() => {
    scaleBackgroundContainer.observe(bannerImage);
  });
</script>

<div class="container">
  <div class="container_header" data-testid="container_header">
    <div
      class="banner-container"
      style={`height: ${initialBannerHeight}rem`}
      bind:this={backgroundContainer}
    >
      <img
        class="banner"
        src={banner}
        alt="banner"
        data-testid="banner"
        bind:this={bannerImage}
      />
    </div>
    <div class="sub_header">
      <div class="logo_container" data-testid="logo_container">
        <img class="logo_img" src={logo} alt="LOGO" />
      </div>
      <div class="company_description">
        <div class="company">{companyName}</div>
        <div class="description">
          <p class={classTruncate}>{companyDescription}</p>
          {#if companyDescription.length > 298}
            <a on:click={viewMore} href={'#'}>{textTruncate}</a>
          {/if}
        </div>
      </div>
    </div>
  </div>
</div>

<style lang="postcss">
  .truncate {
    display: inline-block;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin-bottom: 0rem;
  }

  .full {
    margin-bottom: 0rem;
  }

  .company {
    font-style: normal;
    font-weight: 600;
    font-size: 1.25rem;
    line-height: 1.75rem;
    color: #000000;
  }

  .description {
    font-style: normal;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.375rem;
    color: #595959;
    min-height: 2rem;
    & a {
      vertical-align: top;
      margin-top: -1px;
      color: #2e9990;
    }
  }

  .company_description {
    max-width: 80%;
    width: auto;
    height: auto;
    position: relative;
    float: left;
    margin-top: 1.125rem;
    margin-left: 1.7%;
  }

  .sub_header {
    min-height: 6.375rem;
    max-width: 58.75rem;
    width: auto;
    height: auto;
    margin: auto;
    position: relative;
    background: #ffffff;
  }

  .logo_img {
    display: block;
    margin-left: auto;
    margin-right: auto;
    max-width: 90%;
    max-height: 90%;
    width: auto;
    height: auto;
  }

  .logo_container {
    background: #ffffff;
    box-shadow: 0px 0px 5px rgba(99, 131, 162, 0.25);
    border-radius: 0.25rem;
    height: 6.25rem;
    width: 6.25rem;
    display: flex;
    flex-wrap: wrap;
    align-content: center;
    margin-left: 1.7%;
    z-index: 6;
    position: relative;
    float: left;
    top: -3rem;
  }

  .banner-container {
    position: relative;
    z-index: 3;
    border-radius: 0.25rem 0.25rem 0 0;
    overflow: hidden;
  }

  .banner {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
  }

  .main-header {
    max-width: 58.75rem;
    width: auto;
    height: auto;
    margin: auto;
    position: relative;
  }

  .container_header {
    background-color: #ffffff;
    display: flow-root;
    max-width: 58.75rem;
    width: auto;
    height: auto;
    margin: auto;
    position: relative;
    border-radius: 0.25rem 0.25rem 0 0;
  }
</style>
