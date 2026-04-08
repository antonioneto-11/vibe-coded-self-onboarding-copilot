<script lang="ts">
  import {slide} from 'svelte/transition';
  import {linear} from 'svelte/easing';
  import type {Command} from 'Types/teams';

  export let name: string;
  export let commands: Array<Command> = [];

  let expanded = true;

  const toggle = () => (expanded = !expanded);

  const triggerCommand = (e: MouseEvent, command: Command) => {
    e.stopPropagation();

    command.callback();
  };
</script>

<div class="card w-100" data-testid="collapsibleTableCard">
  <div
    class="card-header bg-lighter h5"
    aria-expanded={expanded}
    on:click={toggle}
    on:keydown={toggle}
    role="button"
    tabindex="0"
  >
    <div class="d-flex justify-content-between">
      <span class="font-weight-bold">{name} Members </span>

      {#each commands as command}
        <a href={'#'} on:click={e => triggerCommand(e, command)}
          >{command.name}</a
        >
      {/each}

      {#if expanded}
        <span><i class="fas fa-angle-up" /></span>
      {:else}
        <span><i class="fas fa-angle-down" /></span>
      {/if}
    </div>
  </div>

  {#if expanded}
    <div class="card-body" transition:slide={{duration: 200, easing: linear}}>
      <div class="table-wrapper">
        <table class="table">
          <thead>
            <tr>
              <th scope="col">Collaborator</th>
              <th scope="col" style="width: 50%">Permissions</th>
              {#if name === 'Regular'}
                <th scope="col">Available Actions</th>
              {/if}
            </tr>
          </thead>

          <tbody>
            <slot />
          </tbody>
        </table>
      </div>
    </div>
  {/if}
</div>

<style>
  .table thead th {
    border: none;
  }

  .table-wrapper {
    overflow-x: auto;
  }

  .card-header {
    cursor: pointer;
  }
</style>
