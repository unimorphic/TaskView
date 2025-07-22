export default defineUnlistedScript(() => {
  function setInputNames(): void {
    const timeSpentInput = document.querySelector(
      "div[data-testid='issue.common.component.log-time-modal.modal.form.time-spent'] input"
    );
    if (timeSpentInput) {
      (timeSpentInput as HTMLInputElement).name = "time_spent";
    }
  }

  new MutationObserver(setInputNames).observe(document.body, {
    childList: true,
    subtree: true,
  });
});
