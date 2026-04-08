<script lang="ts">
  export let title: string;
  export let mobileTitle: string = null;
  export let description: string;
  export let mobileDescription: string = null;
  export let stage: number = null;
  export let buttonUrl: string = null;
  export let buttonText: string = null;
  export let buttonOnClick: () => void = null;

  export let large: boolean = false;
  export let showVector: boolean = false;
</script>

<div class="box" class:large>
  <div class="info">
    <div class="icon-group">
      <div class="icon">
        <slot name="stateIcon" />
      </div>
      {#if stage}
        <div class="stage">
          Step {stage} of 5
        </div>
      {/if}
    </div>
    <div class="text">
      <div class="title">
        {title}
      </div>
      <div class="mobile-title">
        {mobileTitle || title}
      </div>
      <div class="description">
        {description}
      </div>
      <div class="mobile-description">
        {mobileDescription || description}
      </div>

      <div class="html-description">
        <slot name="htmlDescription" />
      </div>
    </div>
  </div>
  <div>
    {#if buttonText}
      {#if buttonOnClick}
        <button on:click={buttonOnClick} class="button">
          {buttonText}
          {#if showVector}
            <slot name="vector" />
          {/if}
        </button>
      {:else}
        <a href={buttonUrl} class="button">
          {buttonText}
          {#if showVector}
            <slot name="vector" />
          {/if}
        </a>
      {/if}
    {/if}
  </div>
</div>

<style>
  .box {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;

    padding: 0.5rem 1rem;
    border-radius: 0.5rem;

    background-color: #2e9990;
    color: white;
  }

  .large {
    width: 100%;
  }

  .info {
    display: flex;
    align-items: center;
    justify-content: space-around;
    gap: 0.7rem;
  }

  .icon {
    margin: 0 0.7rem;
  }

  .icon :global(svg) {
    fill: white;
  }

  .stage {
    font-size: 10px;
    opacity: 0.8;
    margin-top: 0.2rem;
    display: none;
  }

  .title {
    font-weight: bold;
  }

  .mobile-title {
    font-weight: bold;
    display: none;
  }

  .description,
  .html-description,
  .mobile-description {
    font-size: 0.75rem;
  }

  .mobile-description {
    display: none;
  }

  .button {
    background: white;
    padding: 0.5rem;
    border-radius: 5px;
    font-weight: bold;
    box-shadow: 2px 2px 1px rgb(0 0 0 / 15%);
    color: #2e9990;
    border: 0;

    vertical-align: middle;
    text-align: center;
    cursor: pointer;
    display: inline-block;
  }

  .text {
    min-width: 7rem;
  }

  .button:hover {
    color: white;
    background-color: #21857e;
  }

  .button:focus {
    outline: none;
  }

  .large .text {
    width: 15rem;
  }

  @media (max-width: 992px) {
    .title {
      display: none;
    }

    .mobile-title {
      display: block;
    }

    .description {
      display: none;
    }

    .mobile-description {
      display: block;
    }
  }

  @media (max-width: 1200px) {
    .box {
      width: 100%;
    }

    .stage {
      display: block;
      text-wrap: nowrap;
    }

    .large .text {
      width: auto;
    }
  }
</style>
