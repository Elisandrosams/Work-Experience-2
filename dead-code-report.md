# depscan report

```
depscan 1.8.3
project   calico-app@3.4.1
root      .
scanned   35 source files (src/**/*.js, src/**/*.jsx), 1 entry (index.html)
generated 2026-10-14T16:42:07Z
```

## Source files

| File | Lines | Result | dead/where used |
| --- | ---: | --- |
| `src/components/Modal.jsx` | 159 | no importers found | dead |
| `src/components/SettingsPanel.jsx` | 153 | no importers found | dead |
| `src/components/StatTile.jsx` | 102 | no importers found | dead |
| `src/components/charts/TrendChart.jsx` | 142 | no importers found | dead |
| `src/hooks/useFetch.js` | 129 | no importers found | dead |
| `src/pages/InvoicesPage.jsx` | 138 | no importers found | dead |
| `src/pages/overview/panels/RecentActivityPanel.jsx` | 28 | no importers found | used on overview page |
| `src/utils/dates.js` | 112 | no importers found | dead |
| `src/utils/exporters.js` | 118 | no importers found | dead |
| `src/utils/numbers.js` | 110 | no importers found | dead |

10 files, 1191 lines

## Packages

| Package | Installed | Result |
| --- | --- | --- |
| `lodash` | 4.18.1 | no importers found | dead, imported but never used in customersPage.jsx |
| `moment` | 2.31.0 | no importers found | dead, imported but never used in activitypage.jsx |
| `moment-timezone` | 0.5.48 | no importers found | dead, imported but never used in format.js |
| `serve` | 14.2.6 | no importers found | used in the scripts |

4 packages
