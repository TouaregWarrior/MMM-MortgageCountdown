# Changelog

All notable changes to this project will be documented in this file.

## [2.0.0] - 2026-12-08

### Added
- Configurable monthly payment day and colour thresholds/colours.
- Due today, Deal expired and On schedule statuses.
- Optional scheduled completion message.
- Midnight refresh and suspend/resume timer management.
- Configuration and strict calendar date validation.

### Fixed
- Remaining payment count includes the final scheduled payment.
- Calendar-based calculations avoid daylight saving and UTC/local parsing errors.
- Negative deal countdowns and colour gaps at 100 payments and six months.
- Invalid dates no longer produce NaN.

### Changed
- Scoped CSS to the mortgage module, retaining the original global stylesheet separately for migration.
- Removed remote Google Fonts request, duplicated calculations and unused state.
- Safe DOM text rendering and consistent 20px Roboto Condensed styling.
- Updated README with configuration and upgrade instructions.
- No new dependencies.
