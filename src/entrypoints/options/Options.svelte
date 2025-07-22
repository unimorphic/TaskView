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
  } from "../../features";
  import InputImprovementsOption from "../inputImprovements/InputImprovementsOption.svelte";
  import IssueDetailsVerticalLayoutOption from "../issueDetailsVerticalLayout/IssueDetailsVerticalLayoutOption.svelte";
  import RemoveIssueSectionHeadersOption from "../removeIssueSectionHeaders/RemoveIssueSectionHeadersOption.svelte";
  import RemoveNestedScrollbarsOption from "../removeNestedScrollbars/RemoveNestedScrollbarsOption.svelte";
  import OpenOptionsReason from "./OpenOptionsReason";
  import CloseIcon from "./icons/CloseIcon.svelte";
  import ExpandIcon from "./icons/ExpandIcon.svelte";
  import InfoIcon from "./icons/InfoIcon.svelte";
  import WarningIcon from "./icons/WarningIcon.svelte";

  let storageValues: { [key: string]: any } | null = $state(null);
  let openReason: OpenOptionsReason | null = $state(null);

  browser.storage.local.get(Object.keys(features), (values) => {
    storageValues = values;
  });

  browser.runtime.sendMessage({}, (response: OpenOptionsReason) => {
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
    const values = await browser.storage.local.get(Object.keys(features));

    for (const feature of Object.keys(features) as FeatureKey[]) {
      const value = getFeatureStorageValue(feature, values);
      value.isOptionExpanded = expand;
      await setFeatureStorageValue(feature, value);
    }

    storageValues = await browser.storage.local.get(Object.keys(features));
  }
</script>

<h1>Jira View Options</h1>

<Banner
  class="settings-banner"
  onSMUIBannerClosed={onCloseBanner}
  open={openReason !== null}
>
  {#snippet label()}
    <Label>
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
  {/snippet}
  {#snippet actions()}
    <IconButton onclick={onCloseBanner}>
      <Icon><CloseIcon /></Icon>
    </IconButton>
  {/snippet}
</Banner>

<div class="toolbar">
  <div class="info">
    <InfoIcon />
    Any open Jira pages must be reloaded after changing any of the below options
  </div>
  <div>
    <IconButton onclick={onClickCollapseAll} title="Collapse All">
      <Icon><ExpandIcon /></Icon>
    </IconButton>
    <IconButton onclick={onClickExpandAll} title="Expand All">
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

<style lang="scss">
  :global(.settings-banner) {
    margin-bottom: 32px;
  }
  .info {
    align-items: center;
    display: flex;
    font-size: 0.8em;

    & > :global(svg) {
      display: block;
      margin-right: 5px;
    }
  }
  .toolbar {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 32px;
  }
</style>
