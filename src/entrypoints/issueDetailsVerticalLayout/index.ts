export default defineUnlistedScript(() => {
  function moveFields(): void {
    const rightColumn = document.querySelector(
      "div[data-testid='issue.views.issue-details.issue-layout.right-most-column']"
    );
    const leftColumn = document.querySelector(
      "div[data-testid='issue.views.issue-details.issue-layout.left-most-column']"
    );
    if (rightColumn && leftColumn && !leftColumn.contains(rightColumn)) {
      const addButton = leftColumn.querySelector(
        "button[data-testid='issue-view-foundation.quick-add.quick-add-items-compact.add-button-dropdown--trigger']"
      );
      if (addButton) {
        leftColumn.insertBefore(
          rightColumn,
          addButton.parentElement!.parentElement!.parentElement!.parentElement!
            .parentElement!.nextSibling
        );
      }
    }

    const fields = document.querySelector(
      "div[data-testid='issue-view-layout-templates-views.ui.context.visible-hidden.ui.context-items']"
    )?.parentElement;
    const status = document.querySelector(
      "div[data-testid='issue.views.issue-base.context.status-and-approvals-wrapper.status-and-approval'"
    );
    if (fields && status && fields.parentElement === status.parentElement) {
      const siblings = Array.from(fields.parentElement!.childNodes);
      if (siblings.indexOf(fields) - siblings.indexOf(status) > 1) {
        status.parentElement!.insertBefore(
          fields.nextSibling!,
          status.nextSibling
        );
        status.parentElement!.insertBefore(fields, status.nextSibling);
      }
    }
  }

  new MutationObserver(moveFields).observe(document.body, {
    childList: true,
    subtree: true,
  });
});
