<script lang="ts">
  import Option from "../options/Option.svelte";

  export let storageValues: { [key: string]: any };
</script>

<Option
  feature="issueDetailsVerticalLayout"
  {storageValues}
  title="Issue Details Vertical Layout"
>
  Combines the issue detail panels into one vertical layout
</Option>
