<script lang="ts">
  import Check from 'Components/Common/icons/Check.svelte';
  import RightThinArrow from 'Components/Common/icons/RightThinArrow.svelte';
</script>

<div class="features-box">
  <p class="title black-text" data-testid="title">
    Start your community for free
  </p>
  <ul class="features" data-testid="base-features">
    <li class="item">
      <div class="check-container"><Check /></div>
      <span class="text black-text">Investor relations from anywhere</span>
    </li>
    <li class="item">
      <div class="check-container"><Check /></div>
      <span class="text black-text"
        >Easily import your contacts and investors</span
      >
    </li>
    <li class="item">
      <div class="check-container"><Check /></div>
      <span class="text black-text">Email engine & analytics</span>
    </li>
  </ul>
  <h4 class="plus-features-title black-text">Plus:</h4>
  <ul class="features" data-testid="plus-features">
    <li class="item">
      <div><RightThinArrow /></div>
      <span class="subtext black-text"
        >No fees to build your investment community</span
      >
    </li>
    <li class="item">
      <div><RightThinArrow /></div>
      <span class="subtext black-text"
        >Customize emails with videos, podcasts and more</span
      >
    </li>
    <li class="item">
      <div><RightThinArrow /></div>
      <span class="subtext black-text"
        >Member management & document sharing</span
      >
    </li>
    <li class="item">
      <div><RightThinArrow /></div>
      <span class="subtext black-text">Flexible user permissions</span>
    </li>
    <li class="item">
      <div><RightThinArrow /></div>
      <span class="subtext black-text">Begin raising instantly</span>
    </li>
  </ul>
</div>

<style lang="scss">
  .features-box {
    display: flex;
    padding: 1.5rem 1.5rem 2rem 1.5rem;
    flex-direction: column;
    align-items: flex-start;
    border-radius: 1rem;
    border: 0.065rem solid rgba(255, 255, 255, 0.4);
    background: rgba(255, 255, 255, 0.8);
    box-shadow: 0 0.25rem 0.25rem 0 rgba(0, 0, 0, 0.25);
    backdrop-filter: blur(0.75rem);

    & :global(svg) {
      height: 1.5rem;
      width: 1.5rem;
    }

    @media screen and (min-width: 992px) {
      width: 21.75rem;
    }
  }

  .check-container {
    height: 1.5rem;
    width: 1.5rem;
  }

  .title {
    font-size: 2rem;
    font-weight: 500;
    line-height: 2.375rem;
    margin-bottom: 1.5rem;
  }

  .features {
    padding-left: 0;
    margin-bottom: 1.5rem;
  }

  .item {
    font-weight: 500;
    line-height: 1.5rem;
    display: flex;
    align-items: center;
    margin-bottom: 0.655rem;

    & .text {
      margin-left: 0.625rem;
    }

    & .subtext {
      font-weight: 300;
      line-height: 1rem;
      margin-left: 0.625rem;
      letter-spacing: 0.04rem;
      margin-top: 0.375rem;
      margin-bottom: 0.375rem;
    }
  }

  .plus-features-title {
    font-family: Inter;
    font-size: 1rem;
    font-weight: 400;
    margin-bottom: 0.5rem;
  }

  .black-text {
    color: #0d0d0c;
  }
</style>
