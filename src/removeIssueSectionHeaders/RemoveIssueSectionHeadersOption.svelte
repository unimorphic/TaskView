<script lang="ts">
  import Option from "../options/Option.svelte";

  export let storageValues: { [key: string]: any };
</script>

<Option
  feature="removeIssueSectionHeaders"
  {storageValues}
  title="Remove Issue Section Headers"
>
  Removes the issue section headers when expanded
</Option>
