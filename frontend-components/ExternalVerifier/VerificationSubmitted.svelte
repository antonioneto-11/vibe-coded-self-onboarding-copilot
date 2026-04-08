<script lang="ts">
  import {externalAccreditationVerifier} from 'Store/externalAccreditationVerifier/entity';
  import {getFullInvestmentName} from 'Utility/externalAccreditationVerifier/investorProfile';
</script>

<div class="text-xl font-medium text-[#677893] mb-6">
  Accredited Investor Verification
</div>

<div class="text-[#203049] space-y-6">
  <p>Thank you for completing the accredited investor verification.</p>

  <p>
    <span class="font-bold">
      {getFullInvestmentName($externalAccreditationVerifier)}'s
    </span>
    accreditation verification status will be updated appropriately.
  </p>
</div>
