<script lang="ts">
  import Option from "../options/Option.svelte";

  const props: { storageValues: { [key: string]: any } } = $props();
</script>

<Option
  feature="removeNestedScrollbars"
  storageValues={props.storageValues}
  title="Remove Nested Scrollbars"
>
  Removes the nested scroll bar on the filters view
</Option>
