<script lang="ts">
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import ChampagneBottleGif from '../../../../../assets/images/champagne-bottle.gif';
  import ConfettiGif from '../../../../../assets/images/confetti.gif';

  export let thankYouPage = 'champagne';
</script>

<CatalystApp>
  <div data-testid="thank-you-page-section">
    <div class="thank-you-container">
      <input
        type="radio"
        name="thankYouChoose"
        id="thankYouChooseChampagne"
        data-testid="thank-you-choose-champagne"
        value="champagne"
        bind:group={thankYouPage}
      />
      <img
        src={ChampagneBottleGif}
        alt="champagne bottle"
        data-testid="champagne-animation"
        class="ml-2 size-[3rem]"
      />
      <span class="ml-2">Champagne (default)</span>
    </div>
    <div class="!mt-4 thank-you-container">
      <input
        type="radio"
        name="thankYouChoose"
        id="thankYouChooseConfetti"
        data-testid="thank-you-choose-confetti"
        value="confetti"
        bind:group={thankYouPage}
      />
      <img
        src={ConfettiGif}
        alt="confetti"
        data-testid="confetti-animation"
        class="ml-2 size-[3rem]"
      />
      <span class="ml-2">Confetti</span>
    </div>
  </div>
</CatalystApp>

<style lang="postcss">
  .thank-you-container {
    display: flex;
    align-items: center;
  }

  span {
    color: #101828;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
  }
</style>
