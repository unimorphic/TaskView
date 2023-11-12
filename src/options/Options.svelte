<script lang="ts">
  import Accordion from "@smui-extra/accordion";
  import Banner, { Icon, Label } from "@smui/banner";
  import CircularProgress from "@smui/circular-progress";
  import IconButton from "@smui/icon-button";
  import CondensedViewOption from "../condensedView/CondensedViewOption.svelte";
  import features, {
    getFeatureStorageValue,
    setFeatureStorageValue,
    type FeatureKey,
  } from "../features";
  import InputImprovementsOption from "../inputImprovements/InputImprovementsOption.svelte";
  import IssueDetailsVerticalLayoutOption from "../issueDetailsVerticalLayout/IssueDetailsVerticalLayoutOption.svelte";
  import RemoveIssueSectionHeadersOption from "../removeIssueSectionHeaders/RemoveIssueSectionHeadersOption.svelte";
  import RemoveNestedScrollbarsOption from "../removeNestedScrollbars/RemoveNestedScrollbarsOption.svelte";
  import OpenOptionsReason from "./OpenOptionsReason";
  import CloseIcon from "./icons/CloseIcon.svelte";
  import ExpandIcon from "./icons/ExpandIcon.svelte";
  import InfoIcon from "./icons/InfoIcon.svelte";
  import WarningIcon from "./icons/WarningIcon.svelte";

  let storageValues: { [key: string]: any } | null = null;
  let openReason: OpenOptionsReason | null = null;

  chrome.storage.local.get(Object.keys(features), (values) => {
    storageValues = values;
  });

  chrome.runtime.sendMessage({}, (response: OpenOptionsReason) => {
    openReason = response;
  });

  function onClickCollapseAll(): void {
    toggleExpandCollapseAll(false);
  }

  function onClickExpandAll(): void {
    toggleExpandCollapseAll(true);
  }

  function onCloseBanner(): void {
    openReason = null;
  }

  async function toggleExpandCollapseAll(expand: boolean): Promise<void> {
    const values = await chrome.storage.local.get(Object.keys(features));

    for (const feature of Object.keys(features) as FeatureKey[]) {
      const value = getFeatureStorageValue(feature, values);
      value.isOptionExpanded = expand;
      await setFeatureStorageValue(feature, value);
    }

    storageValues = await chrome.storage.local.get(Object.keys(features));
  }
</script>

<h1>Jira View Options</h1>

<Banner
  class="settings-banner"
  on:SMUIBanner:closed={onCloseBanner}
  open={openReason !== null}
>
  <Label slot="label">
    <WarningIcon />
    <div>
      {#if openReason === OpenOptionsReason.install}
        Install successful, enable/disable the below options as desired. This
        page can be opened again by clicking the extension button in the
        extensions toolbar menu.
      {:else if openReason === OpenOptionsReason.update}
        New options have been added, enable/disable them below
      {/if}
    </div>
  </Label>
  <IconButton on:click={onCloseBanner} slot="actions">
    <Icon><CloseIcon /></Icon>
  </IconButton>
</Banner>

<div class="toolbar">
  <div class="info">
    <InfoIcon />
    Any open Jira pages must be reloaded after changing any of the below options
  </div>
  <div>
    <IconButton on:click={onClickCollapseAll} title="Collapse All">
      <Icon><ExpandIcon /></Icon>
    </IconButton>
    <IconButton on:click={onClickExpandAll} title="Expand All">
      <Icon><ExpandIcon rotate /></Icon>
    </IconButton>
  </div>
</div>

<hr />

{#if !storageValues}
  <CircularProgress indeterminate />
{:else}
  <Accordion multiple>
    <CondensedViewOption {storageValues} />
    <InputImprovementsOption {storageValues} />
    <IssueDetailsVerticalLayoutOption {storageValues} />
    <RemoveIssueSectionHeadersOption {storageValues} />
    <RemoveNestedScrollbarsOption {storageValues} />
  </Accordion>
{/if}

<style type="text/scss">
  :global(.settings-banner) {
    margin-bottom: 32px;
  }
  .info {
    & > :global(svg) {
      display: block;
      margin-right: 5px;
    }
    align-items: center;
    display: flex;
    font-size: 0.8em;
  }
  .toolbar {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 32px;
  }
</style>
