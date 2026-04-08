<script lang="ts">
  import authManager from 'Utility/authManager';
  import {ApiTarget} from 'Types/api';
  import api from 'Utility/api';

  let dealId = 1;

  const getAccessToken = async () => {
    const accessToken = await authManager.getAccessToken();

    console.log(accessToken);
  };

  const getDealDetails = async () => {
    const response = await api.get(ApiTarget.V1, `deals/${dealId}`);
    const responseData = await response.json();

    console.log(responseData);
  };
</script>

<div class="container mt-5">
  <h2>Sandbox</h2>
  <div class="row">
    <div class="col">
      <button class="btn btn-primary" on:click={getAccessToken}>
        Log Access Token
      </button>
    </div>
    <div class="col">
      <p>Deal Id</p>
      <input type="number" class="form-control" bind:value={dealId} />
      <button class="btn btn-primary" on:click={getDealDetails}>
        Get Deal Details
      </button>
    </div>
  </div>
</div>
