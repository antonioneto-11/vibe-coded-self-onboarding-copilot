<script lang="ts">
  import type {CompanyParams} from 'Store/companiesStore';

  export let companyParams: CompanyParams;
</script>

<div class="header_container" data-testid="header_container">
  <div class="logo_container" data-testid="logo_container">
    <img
      class="logo_img"
      src={companyParams.logo}
      alt={companyParams.currentCompany.name}
      data-testid="logo_img"
    />
  </div>
  <div class="title_container">
    <span class="managing">Now Managing</span>
    <span class="company_title" data-testid="company_title"
      ><a href={`/companies/${companyParams.currentCompany.id}`}
        >{companyParams.currentCompany.name}</a
      ></span
    >
  </div>
</div>

<style lang="postcss">
  .company_title {
    font-weight: 600;
    font-size: 1.25rem;
    line-height: 1.75rem;
    color: #000000;
  }

  .managing {
    font-weight: bold;
    color: #8c8c8c;
    font-weight: 600;
    font-size: 0.75rem;
    line-height: 1rem;
    text-transform: uppercase;
  }

  .header_container {
    font-style: normal;
    display: flex;
    flex-direction: row;
    justify-content: left;
    background-color: white;
    padding-bottom: 1rem;
  }
  .title_container {
    display: flex;
    flex-direction: column;
    margin-left: 1rem;
  }
  .logo_img {
    display: block;
    margin-left: auto;
    margin-right: auto;
    max-width: 90%;
    max-height: 90%;
    width: auto;
    height: auto;
  }

  .logo_container {
    background: #ffffff;
    box-shadow: 0px 0px 5px rgba(99, 131, 162, 0.25);
    border-radius: 0.25rem;
    height: 4rem;
    width: 4rem;
    display: flex;
    flex-wrap: wrap;
    align-content: center;
    margin-left: 1.7%;
    z-index: 6;
    position: relative;
    float: left;
  }
</style>
