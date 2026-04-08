<script lang="ts">
  import {TextInput} from 'Catalyst/components/TextInput';
  import SwitchBlockContainer from 'Components/deals/IncentiveTiers/Common/SwitchBlockContainer.svelte';
</script>

<SwitchBlockContainer label="Free shares">
  <div class="flex flex-col justify-center items-start gap-2 self-stretch">
    <label for="freeshares" class="text-[#344054] text-sm font-medium">
      Number of free shares
    </label>

    <TextInput
      id="freeshares"
      name="freeshares-text-input"
      class="w-full"
      placeholder="Enter the number of shares you want to offer"
    />
  </div>
</SwitchBlockContainer>
