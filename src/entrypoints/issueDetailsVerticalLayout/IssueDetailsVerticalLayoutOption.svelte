<script lang="ts">
  import Option from "../options/Option.svelte";

  const props: { storageValues: { [key: string]: any } } = $props();
</script>

<Option
  feature="issueDetailsVerticalLayout"
  storageValues={props.storageValues}
  title="Issue Details Vertical Layout"
>
  Combines the issue detail panels into one vertical layout
</Option>
