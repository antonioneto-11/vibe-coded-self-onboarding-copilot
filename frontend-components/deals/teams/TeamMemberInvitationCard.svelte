<script lang="ts">
  import {teamMembers, postMember} from 'Store/teamsPageStore';
  import {alerts} from 'Store/globalStore';
  import {validateEmail} from 'Utility/validation';
  import type {SavedMember} from 'Store/teamsPageStore';

  let email = '';
  let firstName = '';
  let lastName = '';
  let emailInvalid = false;

  const addMember = async () => {
    if (!email.length || !validateEmail(email)) {
      emailInvalid = true;

      return;
    }

    const newMember = {id: 'NEW', firstName, lastName, email, permissions: []};
    const savedMember: SavedMember | boolean = await postMember(newMember);
    if (typeof savedMember !== 'boolean' && savedMember) {
      teamMembers.update(existingMembers => [
        ...existingMembers,
        {
          id: savedMember.id,
          email: savedMember.user.email,
          firstName: savedMember.user.profile.first_name,
          lastName: savedMember.user.profile.last_name,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          permissions: savedMember.roles.map((role: any) => role.role.name),
        },
      ]);
      alerts.add('success', 'Team member successfully added');

      email = '';
      firstName = '';
      lastName = '';
    } else {
      alerts.add(
        'danger',
        'An error occurred adding the team member. Please try again or contact support'
      );
    }
  };

  const resetEmailValidation = () => {
    emailInvalid = false;
  };
</script>

<div class="card w-100" data-testid="team_member_invitation_card">
  <div class="card-body">
    <h4 class="card-title">Invite a Team Member</h4>
    <p>
      Once their information is complete, click <strong>Add to Deal</strong> to invite
      them.
    </p>

    <form class="row align-items-top" on:submit={addMember}>
      <div class="col-sm-6">
        <label class="form-label" for="email">Email Address</label>
        <input
          type="email"
          class="form-control"
          class:is-invalid={emailInvalid}
          id="email"
          bind:value={email}
          required
          on:keypress={resetEmailValidation}
        />
        <div class="invalid-feedback">Please provide a valid email address</div>
      </div>

      <div class="col-sm">
        <label class="form-label" for="firstName">First Name</label>
        <input
          type="text"
          class="form-control"
          id="firstName"
          bind:value={firstName}
        />
      </div>

      <div class="col-sm">
        <label class="form-label" for="lastName">Last Name</label>
        <input
          type="text"
          class="form-control"
          id="lastName"
          bind:value={lastName}
        />
      </div>
    </form>
  </div>

  <div class="card-footer border-top-0 bg-lighter">
    <div class="row">
      <small class="col text-muted mt-2">
        <i class="fas fa-fw fa-sm fa-info-circle pr-1" />
        An email will be sent to the member after the first time you update their
        permissions, or 5 minutes after adding them to the portal (whichever comes
        first)
      </small>

      <div class="col-auto">
        <button class="btn btn-primary" on:click={addMember}>
          Add to Deal
        </button>
      </div>
    </div>
  </div>
</div>
