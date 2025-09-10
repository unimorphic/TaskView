# Task View

Browser extension which improves Jira Cloud (\*.atlassian.net) views to make issue management easier

## Install

[Chrome Web Store](https://chromewebstore.google.com/detail/task-view/oliijlgdcpjhijmpofhegjncdfpopmbb)

[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/task-view/gafcdelkplflgpcjkpfbfchhdfjaiimo)

[Firefox Add-ons](https://addons.mozilla.org/en-CA/firefox/addon/task-view/)

## Features

All of the below features can be enabled/disabled via the extension's options page

### Condensed View

Moves page elements closer together to save space

Before

![condensedViewBefore.png](src/entrypoints/condensedView/images/before.png)

After

![condensedViewAfter.png](src/entrypoints/condensedView/images/after.png)

### Input Improvements

Input (text fields, buttons, etc.) improvements:

  <ul>
    <li>Log work time spent field auto completion (based on input history)</li>
    <li>Workflow drop down mouse cursor pointer</li>
  </ul>

Before

![inputImprovementsBefore.png](src/entrypoints/inputImprovements/images/before.png)

After

![inputImprovementsAfter.png](src/entrypoints/inputImprovements/images/after.png)

### Issue Details Vertical Layout

Combines the issue detail panels into one vertical layout

Before

![issueDetailsVerticalLayoutBefore.png](src/entrypoints/issueDetailsVerticalLayout/images/before.png)

After

![issueDetailsVerticalLayoutAfter.png](src/entrypoints/issueDetailsVerticalLayout/images/after.png)

### Remove Issue Section Headers

Removes the issue section headers when expanded

Before

![removeIssueSectionHeadersBefore.png](src/entrypoints/removeIssueSectionHeaders/images/before.png)

After

![removeIssueSectionHeadersAfter.png](src/entrypoints/removeIssueSectionHeaders/images/after.png)

## FAQ

What happened to "Remove Nested Scrollbars"?

This is now the default behavior of Jira, so it's no longer required

## Build from Source

- Requirements: Node >= 22.12.0 and npm >= 10.9.0
- Run "npm install"
- Run "npm run zip" for Chrome/Edge or "npm run zip:firefox" for Firefox

## Feedback

[Submit](https://bitbucket.org/unimorphic/taskview/issues/new) bug reports and other feedback in the [issues](https://bitbucket.org/unimorphic/taskview/issues?status=new&status=open) section

## License

MIT
