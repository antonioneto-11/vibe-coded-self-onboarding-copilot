<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import type {BadgeProps as BadgePrimitiveProps} from 'Catalyst/components/Badge';
  import {sectionStatus} from './stores/sectionStatus';

  type BadgePrimitiveExcludedProps = 'label' | 'semantic';

  type $$Props = Omit<BadgePrimitiveProps, BadgePrimitiveExcludedProps>;
</script>

<Badge {...$$props} {...$sectionStatus} leadingIcon />
