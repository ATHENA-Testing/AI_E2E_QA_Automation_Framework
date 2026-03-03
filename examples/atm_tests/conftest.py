"""
Pytest configuration and fixtures for ATM tests
"""

import pytest
import logging
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
import json
import os

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('atm_tests.log'),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)


@pytest.fixture(scope="session")
def test_config():
    """
    Load test configuration
    """
    config = {
        "atm_url": "http://localhost:3000/atm",
        "browser": "chrome",
        "headless": False,
        "implicit_wait": 10,
        "explicit_wait": 10,
        "screenshot_dir": "screenshots",
        "log_dir": "logs"
    }
    
    # Create directories if they don't exist
    os.makedirs(config["screenshot_dir"], exist_ok=True)
    os.makedirs(config["log_dir"], exist_ok=True)
    
    logger.info(f"Test configuration loaded: {config}")
    return config


@pytest.fixture(scope="session")
def test_data():
    """
    Load test data
    """
    data = {
        "valid_card": {
            "card_id": "4532-1234-5678-9010",
            "pin": "1234",
            "balance": 500.00,
            "daily_limit": 500.00
        },
        "invalid_card": {
            "card_id": "0000-0000-0000-0000",
            "pin": "0000"
        },
        "locked_card": {
            "card_id": "4532-1234-5678-9011",
            "pin": "1234",
            "status": "locked"
        },
        "low_balance_card": {
            "card_id": "4532-1234-5678-9012",
            "pin": "1234",
            "balance": 50.00,
            "daily_limit": 500.00
        },
        "withdrawal_amounts": {
            "valid": [20, 40, 60, 80, 100, 200],
            "invalid": [25, 35, 45, 55, 75, 150],  # Not multiples of 20
            "exceeds_balance": 600,
            "exceeds_daily_limit": 600
        }
    }
    
    logger.info("Test data loaded")
    return data


@pytest.fixture
def chrome_driver(test_config):
    """
    Initialize Chrome WebDriver
    """
    logger.info("Initializing Chrome WebDriver")
    
    options = Options()
    
    if test_config["headless"]:
        options.add_argument("--headless")
    
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--start-maximized")
    options.add_argument("--disable-blink-features=AutomationControlled")
    options.add_experimental_option("excludeSwitches", ["enable-automation"])
    options.add_experimental_option('useAutomationExtension', False)
    
    driver = webdriver.Chrome(options=options)
    driver.implicitly_wait(test_config["implicit_wait"])
    
    logger.info("Chrome WebDriver initialized")
    
    yield driver
    
    logger.info("Closing Chrome WebDriver")
    driver.quit()


@pytest.fixture
def firefox_driver(test_config):
    """
    Initialize Firefox WebDriver
    """
    logger.info("Initializing Firefox WebDriver")
    
    from selenium.webdriver.firefox.options import Options as FirefoxOptions
    
    options = FirefoxOptions()
    
    if test_config["headless"]:
        options.add_argument("--headless")
    
    options.add_argument("--no-sandbox")
    
    driver = webdriver.Firefox(options=options)
    driver.implicitly_wait(test_config["implicit_wait"])
    
    logger.info("Firefox WebDriver initialized")
    
    yield driver
    
    logger.info("Closing Firefox WebDriver")
    driver.quit()


@pytest.fixture
def safari_driver(test_config):
    """
    Initialize Safari WebDriver
    """
    logger.info("Initializing Safari WebDriver")
    
    driver = webdriver.Safari()
    driver.implicitly_wait(test_config["implicit_wait"])
    
    logger.info("Safari WebDriver initialized")
    
    yield driver
    
    logger.info("Closing Safari WebDriver")
    driver.quit()


def pytest_configure(config):
    """
    Configure pytest
    """
    logger.info("Configuring pytest")
    config.addinivalue_line(
        "markers", "smoke: mark test as smoke test"
    )
    config.addinivalue_line(
        "markers", "regression: mark test as regression test"
    )
    config.addinivalue_line(
        "markers", "security: mark test as security test"
    )
    config.addinivalue_line(
        "markers", "performance: mark test as performance test"
    )


def pytest_collection_modifyitems(config, items):
    """
    Modify test collection
    """
    for item in items:
        # Add markers based on test name
        if "smoke" in item.nodeid:
            item.add_marker(pytest.mark.smoke)
        if "security" in item.nodeid:
            item.add_marker(pytest.mark.security)
        if "performance" in item.nodeid:
            item.add_marker(pytest.mark.performance)


@pytest.hookimpl(tryfirst=True, hookwrapper=True)
def pytest_runtest_makereport(item, call):
    """
    Generate test report
    """
    outcome = yield
    rep = outcome.get_result()
    
    if rep.when == "call":
        if rep.failed:
            logger.error(f"Test failed: {item.nodeid}")
        elif rep.passed:
            logger.info(f"Test passed: {item.nodeid}")


# Test data generators

def generate_valid_withdrawal_amounts():
    """Generate valid withdrawal amounts"""
    return [20, 40, 60, 80, 100, 200, 300, 400, 500]


def generate_invalid_withdrawal_amounts():
    """Generate invalid withdrawal amounts"""
    return [25, 35, 45, 55, 75, 150, 175, 225, 250]


def generate_test_cards():
    """Generate test card data"""
    return [
        {
            "card_id": "4532-1234-5678-9010",
            "pin": "1234",
            "balance": 500.00,
            "daily_limit": 500.00,
            "status": "active"
        },
        {
            "card_id": "4532-1234-5678-9011",
            "pin": "1234",
            "balance": 50.00,
            "daily_limit": 500.00,
            "status": "active"
        },
        {
            "card_id": "4532-1234-5678-9012",
            "pin": "1234",
            "balance": 1000.00,
            "daily_limit": 500.00,
            "status": "active"
        }
    ]


@pytest.fixture(params=generate_valid_withdrawal_amounts())
def valid_amount(request):
    """Parametrized fixture for valid amounts"""
    return request.param


@pytest.fixture(params=generate_invalid_withdrawal_amounts())
def invalid_amount(request):
    """Parametrized fixture for invalid amounts"""
    return request.param


@pytest.fixture(params=generate_test_cards())
def test_card(request):
    """Parametrized fixture for test cards"""
    return request.param
