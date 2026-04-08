<script lang="ts">
  import {MenuItemAvatarImage} from '.';
  import {Menu} from '../Menu';
  import {Button} from 'Catalyst/components/Button';
</script>

<Button label="Trigger" />
<Menu style="companyDropdown">
  <MenuItemAvatarImage
    header="really long header really long header really long header"
    label="really long label really long label really long label"
  />
</Menu>
