<script lang="ts">
  export let nationalId: string;
</script>

<div data-testid="tin-help-text" class="tin-help-text">
  <p>
    Since this is a financial transaction we are required by regulators like the
    SEC & US Department of Treasury to perform AML (Anti Money Laundering) & KYC
    (Know Your Customer) verification in order to avoid money laundering, fraud,
    and identity theft.
  </p>
  <p>
    The Taxpayer Identification Number (TIN), for example Social Security Number
    (SSN), Employment Identification Number (EIN), Individual Tax Identification
    Number (ITIN), Social Insurance Number (SIN), {nationalId} is used by the broker
    to fulfill its responsibilities with its Anti-Money Laundering (AML) Program as
    required by the Bank Secrecy Act (BSA) and its implementing regulations and FINRA
    Rule 3310 (AML Compliance Program) by requesting, reviewing, and verifying data
    and documentation provided during securities transactions, prior to acceptance.
  </p>
  <p>Here’s why they are required for startup investments:</p>
  <ol>
    <li>
      <b>Preventing Illegal Activities:</b> Money laundering involves the concealment
      or disguise of money derived from criminal origins by processing it through
      a single or series of transactions to make it appear as if it comes from a legal,
      legitimate source or constitute legitimate assets. Having a verification process,
      whereby investors are reviewed, checked against governmental databases, and
      all investment funds are evaluated, startups can feel confident they are protecting
      themselves from civil and criminal penalties and preventing terrorist financing,
      drug trafficking, tax evasion, corruption, fraud, and other financial crimes.
    </li>
    <li>
      <b>Identity Verification/Data:</b> KYC processes help collect essential pieces
      of data and verify the identity and authority of the investors, ensuring that
      they are indeed who they claim to be and are authorized to process the transaction
      they seek to make. This protects against identity theft and fraud.
    </li>
    <li>
      <b>Regulatory Compliance:</b> Compliance with AML and KYC requirements is mandatory
      in many jurisdictions. Failure to comply can lead to severe civil penalties,
      including heavy fines, and even criminal penalties.
    </li>
  </ol>
</div>

<style lang="postcss">
  li {
    list-style-position: outside;
  }

  ol {
    list-style-type: decimal;
    padding: 1rem 0 1rem 1.5rem;
    line-height: 1rem;
  }

  li::marker {
    font-weight: bold;
  }

  p {
    padding: 0.5rem 0;
  }
</style>
