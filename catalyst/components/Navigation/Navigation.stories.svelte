<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Navigation} from '.';

  export const meta = {
    title: 'Organisms/Navigation/Navigation',
    component: Navigation,
  };
</script>

<script lang="ts">
  import {incompleteProgress} from 'Mocks/launchChecklist/launchChecklistMock';
</script>

<Template>
  <div class="-m-4 h-lvh">
    <Navigation
      groups={[
        {
          options: [
            {href: '#', icon: 'home', label: 'Home'},
            {href: '#', icon: 'handshake', label: 'Deals'},
            {href: '#', icon: 'crowdsource', label: 'Members'},
            {
              footer: {href: '#', label: 'Engage settings'},
              groups: [
                {
                  options: [
                    {href: '#', label: 'Feed'},
                    {href: '#', label: 'Documents'},
                    {href: '#', label: 'FAQs'},
                    {href: '#', label: 'Members Portal'},
                  ],
                },
              ],
              header: {
                badge: 'Freemium',
                icon: 'matter',
                label: 'Engage',
                type: 'default',
              },
              icon: 'matter',
              label: 'Engage',
            },
          ],
        },
        {
          label: 'Recently viewed',
          options: [
            {
              launchChecklistProgress: incompleteProgress,
              header: {
                badge: 'Freemium',
                badgeSemantic: 'warning',
                icon: 'matter',
                label: 'Alpine Ventures Reg CF',
                type: 'default',
              },
              icon: 'data_exploration',
              label: 'Alpine Ventures Reg CF',
            },
            {
              href: '#',
              icon: 'data_exploration',
              label: 'Alpine Ventures Reg D',
            },
          ],
        },
      ]}
      on:optionselect={option => {
        console.log(option);
      }}
    />
  </div>
</Template>

<Story name="Overview" />
