<script lang="ts">
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {Checkbox} from 'Catalyst/components/Checkbox';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {FormControl} from 'Catalyst/components/FormControl';
  import {w9FormData} from 'Store/engage/w9FormStore';
</script>

<div class="flex flex-col gap-5">
  <SectionNotice semantic="info">
    <div class="flex flex-col gap-2">
      <p class="font-medium">Under penalties of perjury, I certify that:</p>
      <ul class="list-disc pl-5 space-y-1 text-sm">
        <li>
          The number shown on this form is my correct Taxpayer Identification
          Number (TIN).
        </li>
        <li>
          I am not subject to backup withholding because: (a) I am exempt from
          backup withholding, or (b) I have not been notified by the Internal
          Revenue Service (IRS) that I am subject to backup withholding, or (c)
          the IRS has notified me that I am no longer subject to backup
          withholding.
        </li>
        <li>I am a U.S citizen or other U.S person.</li>
        <li>
          The FATCA code(s) entered on this form (if any) indicating that I am
          exempt from FATCA reporting is correct.
        </li>
      </ul>
    </div>
  </SectionNotice>

  <Checkbox
    id="w9-certification-agree"
    label="I have read and agree to the certification statement above."
    bind:checked={$w9FormData.certificationAgreed}
  />

  <FormControl forName="w9-signature">
    <TextInput
      id="w9-signature"
      label="Signature - type your full legal name to sign"
      bind:value={$w9FormData.signatureName}
      placeholder="Type your full legal name"
    />
  </FormControl>

  <p class="text-xs text-gray-400">
    By typing your name above, you are signing this form electronically with the
    same legal effect as a physical signature.
  </p>
</div>
