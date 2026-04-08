<script lang="ts">
  import {teamMembers} from 'Store/teamsPageStore';
  import TeamMemberRow from './TeamMemberRow.svelte';
</script>

{#each $teamMembers as teamMember}
  <TeamMemberRow member={teamMember} />
{/each}
