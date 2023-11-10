<script lang="ts">
  import Option from "../options/Option.svelte";

  export let storageValues: { [key: string]: any };
</script>

<Option
  feature="inputImprovements"
  {storageValues}
  title="Input Improvements"
>
  Small input (text fields, buttons, etc.) enhancements
</Option>
