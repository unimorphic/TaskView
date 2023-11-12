<script lang="ts">
  import Option from "../options/Option.svelte";

  export let storageValues: { [key: string]: any };
</script>

<Option
  feature="inputImprovements"
  {storageValues}
  title="Input Improvements"
>
  Input (text fields, buttons, etc.) improvements:
  <ul>
    <li>Log work time spent field auto completion (based on input history)</li>
    <li>Workflow drop down mouse cursor pointer</li>
  </ul>
</Option>
