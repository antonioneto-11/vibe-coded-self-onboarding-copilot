<script lang="ts">
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {SecureMaskedInput} from 'Catalyst/components/SecureMaskedInput';
  import {w9FormData} from 'Store/engage/w9FormStore';

  $: formattedAddress = [
    $w9FormData.addressLine1,
    $w9FormData.addressLine2,
    [$w9FormData.city, $w9FormData.region || $w9FormData.regionCode]
      .filter(Boolean)
      .join(', '),
    $w9FormData.postalCode,
  ]
    .filter(Boolean)
    .join(', ');

  $: tinLabel =
    $w9FormData.tinType === 'ssn'
      ? 'Social Security Number (SSN)'
      : 'Employer Identification Number (EIN)';

  $: tinValue =
    $w9FormData.tinType === 'ssn' ? $w9FormData.ssn : $w9FormData.ein;

  $: tinMask = $w9FormData.tinType === 'ssn' ? '000-00-0000' : '00-0000000';

  export let verifying = false;

  export const triggerVerification = (): Promise<boolean> => {
    verifying = true;
    return new Promise(resolve => {
      setTimeout(() => {
        // TODO(ISR-251): Replace with real IRS TIN verification API call
        const succeeded = true;
        const status = succeeded ? 'success' : 'failed';
        w9FormData.update(d => ({...d, verificationStatus: status}));
        verifying = false;
        resolve(succeeded);
      }, 500);
    });
  };
</script>

<div class="flex flex-col gap-5">
  {#if $w9FormData.verificationStatus !== 'failed'}
    <SectionNotice
      semantic="info"
      message="Before completing your W-9 Form, we need to verify that your name and Tax Identification Number match IRS records. Please review the information and click the button to verify and continue with the process."
    />
  {/if}

  <div class="rounded-lg border border-gray-200 p-6">
    <h4 class="text-lg font-semibold text-gray-900 mb-4">
      Taxpayer information
    </h4>

    <div class="grid grid-cols-3 gap-4">
      <div>
        <p class="text-sm text-gray-500 mb-1">Name</p>
        <p class="text-sm font-medium text-gray-900">{$w9FormData.name}</p>
      </div>

      <div>
        <p class="text-sm text-gray-500 mb-1">Address</p>
        <p class="text-sm font-medium text-gray-900">{formattedAddress}</p>
      </div>

      <div>
        <p class="text-sm text-gray-500 mb-1">{tinLabel}</p>
        <SecureMaskedInput mask={tinMask} value={tinValue} disabled={true} />
      </div>
    </div>
  </div>

  {#if $w9FormData.verificationStatus === 'failed'}
    <SectionNotice
      semantic="error"
      message="Verification already failed with this information. We couldn't verify your name. Use the back button to update your name, TIN, or address and try again."
    />
  {/if}

  {#if verifying}
    <p class="text-sm text-gray-500 text-center">Verifying...</p>
  {/if}
</div>
