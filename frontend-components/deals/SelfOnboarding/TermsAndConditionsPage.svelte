<script lang="ts">
  import Layout from './Layout.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import FileInput from 'Components/Common/Form/FileInput/FileInput.svelte';
  import {alerts} from 'Store/globalStore';
  import {uploadDocument} from 'Utility/deals/SelfOnboarding/Setup';

  export let dealId: number;
  export let offeringTypeLabel: string;

  const editDealUrl: string = '/deals/' + dealId + '/edit';

  const handleDocumentUpload = async (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    e: any,
    documentType: string
  ): Promise<void> => {
    try {
      await uploadDocument(e.target.files[0], documentType, dealId);
    } catch (error) {
      alerts.add('danger', error.message);
    }
  };
</script>

<Layout stepNumber={3} {offeringTypeLabel}>
  <div class="card-body">
    <h5 class="font-weight-bold">
      Upload Terms & Conditions and other required documents
    </h5>
    <ul class="text-muted mb-2">
      <li>Upload a PDF of your subscription agreement's Terms & Conditions.</li>
      <li>
        Please ensure the font of each file is Arial, size 11, to be consistent
        with our templates.
      </li>
      <li>
        Does your offering require specific documents? (Common examples:
        Shareholder Agreement, Declaration for Removal of Legends.) Attach those
        documents in the area below.
      </li>
      <li>
        Don't have your Terms & Conditions or required documents yet? Click
        Next, complete the rest of the information, and upload your required
        documents later on in your Agreements Tab.
      </li>
    </ul>
    <Form id="terms-and-conditions-form">
      <div
        class="form-group"
        on:input={e => handleDocumentUpload(e, 'termsAndConditions')}
      >
        <FileInput name="termsAndConditions" accept=".pdf" />
      </div>
    </Form>
    <h5 class="font-weight-bold">Upload supporting documents (optional)</h5>
    <div class="text-muted mb-2">
      Attach a term sheet, investor presentation, or any other helpful documents
      for your investors.
    </div>
    <Form id="additional-document-form">
      <div
        class="form-group"
        on:input={e => handleDocumentUpload(e, 'additionalDocument')}
      >
        <FileInput
          name="supportingDocument"
          accept="image/*, .pdf, .doc, .docx"
        />
      </div>
    </Form>
  </div>
  <div class="card-footer text-right">
    <a href="/dashboard">
      <button class="btn btn-outline-primary"> Return to Dashboard </button>
    </a>
    <a href={editDealUrl}>
      <button class="btn btn-primary"> Next </button>
    </a>
  </div>
</Layout>
