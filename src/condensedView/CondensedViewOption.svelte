<script lang="ts">
  import Option from "../options/Option.svelte";

  export let storageValues: { [key: string]: any };
</script>

<Option
  feature="condensedView"
  {storageValues}
  title="Condensed View"
>
  Moves page elements closer together to save space
</Option>
