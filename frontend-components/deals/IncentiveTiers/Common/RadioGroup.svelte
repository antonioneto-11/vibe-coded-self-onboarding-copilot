<script lang="ts">
  export let options: Array<{
    title: string;
    value: string;
  }>;
  export let name: string;
  export let selectedValue: string = '';
</script>

{#each options as option}
  <label
    class="w-full flex items-center cursor-pointer px-4 py-2
        bg-[#f9fafb] rounded-xl !border !border-[#f9fafb]
        [&:has(input:checked)]:!border-[#ABD6D3]
        custom-radio-btn"
  >
    <input
      type="radio"
      {name}
      value={option.value}
      bind:group={selectedValue}
      class="appearance-none opacity-0
          w-full h-full cursor-pointer"
      data-testid={`${name}-${option.value}`}
    />

    <span class="checkmark" />
    <span
      class="ml-3 text-[#101828] font-inter text-base font-normal leading-6"
    >
      {option.title}
    </span>
  </label>
{/each}

<style>
  .custom-radio-btn input[type='radio'] {
    position: absolute;
    opacity: 0;
    cursor: pointer;
  }

  .custom-radio-btn .checkmark {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    display: inline-block;
    border: 1px solid #d0d5dd;
    padding: 3px;
    position: absolute;
    left: 14px;
    transition: opacity 0.3s ease;
  }

  .custom-radio-btn input[type='radio']:checked ~ .checkmark {
    background-origin: content-box;
    background-repeat: no-repeat;
    background-image: radial-gradient(
      circle at center,
      #2e9990 3.5px,
      rgba(255, 255, 255, 0) 0
    );
    border: 1px solid #2e9990;
  }

  .custom-radio-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
  }
</style>
