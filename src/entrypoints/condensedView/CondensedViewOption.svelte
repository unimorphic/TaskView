<script lang="ts">
  import Option from "../options/Option.svelte";

  const props: { storageValues: { [key: string]: any } } = $props();
</script>

<Option
  feature="condensedView"
  storageValues={props.storageValues}
  title="Condensed View"
>
  Moves page elements closer together to save space
</Option>
