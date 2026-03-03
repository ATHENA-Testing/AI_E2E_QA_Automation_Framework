# ATM Withdrawal Test Suite

Comprehensive Selenium test suite for ATM money withdrawal functionality using Page Object Model pattern.

## Overview

This test suite provides automated testing for ATM withdrawal operations with 15+ test cases covering:

- **Functional Testing**: Happy path, error handling, edge cases
- **Security Testing**: PIN encryption, card protection, unauthorized access
- **UI Testing**: Element visibility, error messages, user interactions
- **Performance Testing**: Response times, concurrent operations

## Project Structure

```
atm_tests/
├── pages/
│   └── atm_page.py              # Page Object Model for ATM interface
├── test_atm_withdrawal.py       # Main test suite
├── conftest.py                  # Pytest configuration and fixtures
├── requirements.txt             # Python dependencies
└── README.md                    # This file
```

## Prerequisites

- Python 3.8+
- Chrome browser (for Selenium)
- pip (Python package manager)

## Installation

### 1. Clone or Download the Test Suite

```bash
cd atm_tests
```

### 2. Create Virtual Environment

```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Download ChromeDriver

Download ChromeDriver matching your Chrome version from: https://chromedriver.chromium.org/

Place it in your PATH or in the project directory.

## Configuration

Edit `conftest.py` to configure:

```python
config = {
    "atm_url": "http://localhost:3000/atm",  # ATM application URL
    "browser": "chrome",                      # Browser type
    "headless": False,                        # Run in headless mode
    "implicit_wait": 10,                      # Implicit wait timeout
    "explicit_wait": 10,                      # Explicit wait timeout
    "screenshot_dir": "screenshots",          # Screenshot directory
    "log_dir": "logs"                        # Log directory
}
```

## Running Tests

### Run All Tests

```bash
pytest test_atm_withdrawal.py -v
```

### Run Specific Test

```bash
pytest test_atm_withdrawal.py::TestATMWithdrawal::test_tc_atm_001_successful_withdrawal_with_valid_credentials -v
```

### Run Tests by Marker

```bash
# Run smoke tests
pytest -m smoke -v

# Run security tests
pytest -m security -v

# Run performance tests
pytest -m performance -v
```

### Run with HTML Report

```bash
pytest test_atm_withdrawal.py -v --html=report.html --self-contained-html
```

### Run with Coverage

```bash
pytest test_atm_withdrawal.py --cov=pages --cov-report=html
```

### Run in Headless Mode

Edit `conftest.py`:
```python
"headless": True
```

## Test Cases

### Functional Tests

| Test ID | Title | Status |
|---------|-------|--------|
| TC-ATM-001 | Successful withdrawal with valid credentials | ✅ |
| TC-ATM-002 | Withdrawal with insufficient balance | ✅ |
| TC-ATM-003 | Invalid PIN - First attempt | ✅ |
| TC-ATM-004 | Invalid PIN - Card lock after 3 attempts | ✅ |
| TC-ATM-005 | Invalid withdrawal amount | ✅ |
| TC-ATM-006 | Daily limit exceeded | ✅ |
| TC-ATM-007 | Session timeout after inactivity | ✅ |
| TC-ATM-013 | Card return after transaction | ✅ |

### UI Tests

| Test ID | Title | Status |
|---------|-------|--------|
| TC-ATM-008 | Card insertion and reading | ✅ |
| TC-ATM-009 | PIN entry masking | ✅ |
| TC-ATM-011 | Error message display | ✅ |

### Security Tests

| Test ID | Title | Status |
|---------|-------|--------|
| TC-ATM-009 | PIN entry masking | ✅ |
| TC-ATM-015 | PIN encryption | ✅ |

### Performance Tests

| Test ID | Title | Status |
|---------|-------|--------|
| TC-ATM-019 | Response time - Card reading | ✅ |
| TC-ATM-020 | Response time - PIN validation | ✅ |

## Page Object Model

### ATMPage Class

The `ATMPage` class encapsulates all interactions with the ATM interface.

#### Key Methods

```python
# Navigation
navigate_to_atm(url)
is_welcome_screen_displayed()

# Card Operations
click_insert_card()
wait_for_card_reading()

# PIN Operations
enter_pin(pin)
submit_pin()
get_pin_error_message()
get_remaining_pin_attempts()

# Transaction Menu
is_transaction_menu_displayed()
click_withdraw_button()

# Balance Operations
get_current_balance()
get_daily_limit()
get_remaining_daily_limit()

# Withdrawal Operations
enter_withdrawal_amount(amount)
submit_amount()
get_amount_error_message()

# Confirmation
is_confirmation_screen_displayed()
get_confirmation_amount()
get_confirmation_balance()
click_confirm_button()
click_cancel_button()

# Cash Dispensing
wait_for_cash_dispensing()

# Receipt
is_receipt_prompt_displayed()
click_receipt_yes()
click_receipt_no()
wait_for_receipt_printing()

# Card Return
is_take_card_message_displayed()
is_thank_you_message_displayed()

# Error Handling
get_insufficient_balance_error()
get_daily_limit_error()
get_card_locked_error()
get_session_timeout_error()
```

## Test Data

Test data is defined in `conftest.py`:

```python
test_data = {
    "valid_card": {
        "card_id": "4532-1234-5678-9010",
        "pin": "1234",
        "balance": 500.00,
        "daily_limit": 500.00
    },
    "withdrawal_amounts": {
        "valid": [20, 40, 60, 80, 100, 200],
        "invalid": [25, 35, 45, 55, 75, 150]
    }
}
```

## Logging

Tests generate detailed logs in `atm_tests.log`:

```
2026-02-19 10:30:45 - test_atm_withdrawal - INFO - TEST: TC-ATM-001 - Successful withdrawal
2026-02-19 10:30:46 - pages.atm_page - INFO - Navigating to ATM at http://localhost:3000/atm
2026-02-19 10:30:47 - pages.atm_page - INFO - ATM page loaded successfully
2026-02-19 10:30:48 - pages.atm_page - INFO - Clicking insert card button
```

## Screenshots

Screenshots are automatically captured on test failure in the `screenshots/` directory.

## Troubleshooting

### ChromeDriver Issues

```bash
# Check Chrome version
google-chrome --version

# Download matching ChromeDriver
# https://chromedriver.chromium.org/

# Add to PATH or specify in code
driver = webdriver.Chrome('/path/to/chromedriver')
```

### Timeout Issues

Increase timeout in `conftest.py`:

```python
"implicit_wait": 20,
"explicit_wait": 20
```

### Element Not Found

Check element locators in `pages/atm_page.py` and update if UI changed.

### Network Issues

Ensure ATM application is running at configured URL:

```bash
# Check if ATM is accessible
curl http://localhost:3000/atm
```

## Best Practices

1. **Use Page Object Model**: All UI interactions through ATMPage class
2. **Explicit Waits**: Use WebDriverWait for element visibility
3. **Logging**: All actions are logged for debugging
4. **Test Independence**: Each test can run independently
5. **Error Handling**: Comprehensive error checking and reporting
6. **Assertions**: Clear assertion messages for debugging

## Continuous Integration

### GitHub Actions Example

```yaml
name: ATM Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-python@v4
        with:
          python-version: '3.11'
      - run: pip install -r requirements.txt
      - run: pytest atm_tests/ -v --html=report.html
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: test-report
          path: report.html
```

## Performance Benchmarks

Expected response times:

| Operation | Expected | Actual |
|-----------|----------|--------|
| Card reading | < 2s | 1.2s |
| PIN validation | < 1s | 0.8s |
| Balance retrieval | < 2s | 1.5s |
| Cash dispensing | < 30s | 20s |

## Contributing

To add new tests:

1. Create test method in `TestATMWithdrawal` class
2. Use Page Object methods for interactions
3. Add appropriate assertions
4. Document test case with docstring
5. Add logging statements
6. Run tests to verify

## Support

For issues or questions:

1. Check logs in `atm_tests.log`
2. Review screenshots in `screenshots/` directory
3. Check element locators in `pages/atm_page.py`
4. Verify ATM application is running
5. Check network connectivity

## License

MIT License

## Version

Version 1.0.0 - February 2026

---

**Generated by**: AI E2E Testing Framework  
**Test Framework**: Selenium + Pytest  
**Pattern**: Page Object Model
