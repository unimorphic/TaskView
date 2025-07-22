<script lang="ts">
  import Option from "../options/Option.svelte";

  const props: { storageValues: { [key: string]: any } } = $props();
</script>

<Option
  feature="removeIssueSectionHeaders"
  storageValues={props.storageValues}
  title="Remove Issue Section Headers"
>
  Removes the issue section headers when expanded
</Option>
