# MMM-MortgageCountdown

A [MagicMirror²](https://github.com/MagicMirrorOrg/MagicMirror) module by TouaregWarrior that tracks your remaining scheduled mortgage payments, months until your next deal switch and whether you are ahead of or behind your original completion date.

## Example

![screenshot](MMM-MortgageCountdown.png)

## Features

- Countdown of remaining scheduled monthly mortgage payments.
- Countdown to your next mortgage deal switch.
- Comparison with your original completion date.
- Configurable payment day, colour thresholds and completion message.
- Local calculations without lender access or an API key.

## Requirements

- A working MagicMirror² installation.
- No additional packages or external services are required.

## Installation

Run the following commands to install the module:

```bash
cd ~/MagicMirror/modules
git clone https://github.com/TouaregWarrior/MMM-MortgageCountdown
```

Restart MagicMirror² after adding the configuration below.

## Updating

Before updating from v1, back up your existing module CSS. It contained global MagicMirror layout rules. Version 2 scopes CSS to the mortgage module only. If you relied on the old global rules, review `legacy-layout.css` (a copy of the supplied v1 stylesheet) and merge any required rules into `~/MagicMirror/css/custom.css`. Do not overwrite your existing custom CSS. New installations should not load the legacy stylesheet.

```bash
cd ~/MagicMirror/modules/MMM-MortgageCountdown
git pull
```

Restart MagicMirror. Existing configurations remain supported; set `paymentDay` if your payments are not on the first. The corrected inclusive payment count may differ from v1 by one.

## Configuration

To use this module, add the following configuration block to the modules array in the `config/config.js` file:

```js
{
    module: "MMM-MortgageCountdown",
    position: "top_right",
    config: {
        width: "450px",
        lastPaymentDate: "2033-01-01",
        nextSwitchDate: "2027-01-01",
        originalCompletionDate: "2038-08-30",
        paymentDay: 1
    }
},
```

Set the three dates to your own circumstances, using YYYY-MM-DD. Keep the original completion date unchanged when you shorten your mortgage term.

## Configuration Options

| Option | Default | Description |
|---|---|---|
| `width` | `"450px"` | Module and header width in pixels. Accepts `400` or `"400px"`. Limited to the available column width. |
| `lastPaymentDate` | `2030-01-01` | Anticipated final payment date |
| `nextSwitchDate` | `2026-04-01` | Deal expiry or planned switch date |
| `originalCompletionDate` | `2032-01-01` | Original payoff date |
| `paymentDay` | `1` | Monthly payment day (1–31); shorter months use their last day |
| `updateInterval` | `900000` | Refresh interval in milliseconds (15 minutes); also refreshes at midnight |
| `paymentsRedThreshold` | `100` | Red at or above this number |
| `paymentsYellowThreshold` | `50` | Yellow at or above this number, below red |
| `switchRedThreshold` | `6` | Red at or below this number |
| `switchYellowThreshold` | `12` | Yellow above red and at or below this number |
| `redColor` | `"red"` | CSS colour for red status |
| `yellowColor` | `"yellow"` | CSS colour for yellow status |
| `greenColor` | `"green"` | CSS colour for green status |
| `showCompletionMessage` | `true` | Show a message after the scheduled final payment date |
| `completionMessage` | `"Scheduled final payment date passed"` | Completion message text |

### Full Configuration Example

The dates below are illustrative; replace them with your own. All other values use the documented defaults.

```js
{
    module: "MMM-MortgageCountdown",
    position: "top_right",
    config: {
        width: "450px",
        lastPaymentDate: "2033-01-01",
        nextSwitchDate: "2027-01-01",
        originalCompletionDate: "2038-08-30",
        paymentDay: 1,
        updateInterval: 900000,
        paymentsRedThreshold: 100,
        paymentsYellowThreshold: 50,
        switchRedThreshold: 6,
        switchYellowThreshold: 12,
        redColor: "red",
        yellowColor: "yellow",
        greenColor: "green",
        showCompletionMessage: true,
        completionMessage: "Scheduled final payment date passed"
    }
},
```

## How the countdown works

Payments are counted monthly, including today's scheduled payment and the explicitly configured final payment. The count drops the day after a scheduled payment. No lender data is retrieved, and actual payments, weekends and bank holiday adjustments are not tracked. Deal countdowns show whole calendar months, Due today, or Deal expired. Schedule differences are expressed in calendar months; different dates within the same month can show a zero-month difference. Identical completion dates show On schedule. Invalid dates display Invalid date instead of NaN. Invalid numeric options fall back to defaults.

The completion message indicates that the configured date has passed, not that the lender has confirmed repayment.

## Troubleshooting

| Issue | Suggested action |
|---|---|
| Module does not appear | Check the module directory name and configuration syntax, then restart MagicMirror². |
| Invalid date displayed | Check that all three dates use the YYYY-MM-DD format and are valid calendar dates. |
| Payment count differs from expectations | Check the configured payment day and final payment date. The count includes today's scheduled payment. |
| Layout changes after upgrading from v1 | Review the CSS migration instructions in Updating. |

## Support

If you find this module useful, please consider buying me a coffee to support its continued development.

All my MagicMirror modules are developed and maintained in my spare time. Your support is greatly appreciated.

[![Buy Me a Coffee](https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png)](https://buymeacoffee.com/touaregwarrior)

## License

[MIT](LICENSE) © TouaregWarrior

## Changelog

[View changes](CHANGELOG.md)
