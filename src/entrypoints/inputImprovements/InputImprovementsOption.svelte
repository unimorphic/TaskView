<script lang="ts">
  import Option from "../options/Option.svelte";

  const props: { storageValues: { [key: string]: any } } = $props();
</script>

<Option
  feature="inputImprovements"
  storageValues={props.storageValues}
  title="Input Improvements"
>
  Input (text fields, buttons, etc.) improvements:
  <ul>
    <li>Log work time spent field auto completion (based on input history)</li>
    <li>Workflow drop down mouse cursor pointer</li>
  </ul>
</Option>
