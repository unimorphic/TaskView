export default defineUnlistedScript(() => {
  function setInputNames(): void {
    const timeSpentInput = document.querySelector(
      "div[data-testid='issue.common.component.log-time-modal.modal.form.time-spent'] input"
    ) as HTMLInputElement | undefined;
    if (timeSpentInput) {
      timeSpentInput.name = "time_spent";
    }

    const timeDialogContents = document.querySelector(
      "div[data-testid='issue.issue-view.common.log-time-modal-dialog.contents']"
    );
    if (
      timeDialogContents &&
      timeDialogContents.parentNode?.nodeName !== "FORM"
    ) {
      const form = document.createElement("form");
      form.setAttribute("action", "javascript:void(0)");
      timeDialogContents.parentNode!.appendChild(form);
      form.appendChild(timeDialogContents);

      const submitButton = document.querySelector(
        "button[data-testid='issue.common.component.log-time-modal.modal.footer.save-button']"
      ) as HTMLElement | undefined;
      if (submitButton) {
        submitButton.addEventListener("click", () => form.submit());
      }
    }
  }

  new MutationObserver(setInputNames).observe(document.body, {
    childList: true,
    subtree: true,
  });
});
