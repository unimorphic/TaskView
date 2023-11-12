<script lang="ts">
  import Option from "../options/Option.svelte";

  export let storageValues: { [key: string]: any };
</script>

<Option
  feature="removeNestedScrollbars"
  {storageValues}
  title="Remove Nested Scrollbars"
>
  Removes the nested scroll bar on the filters view
</Option>
