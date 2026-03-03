"""
ATM Page Object Model
Encapsulates all interactions with the ATM web interface
"""

from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import TimeoutException, NoSuchElementException
import logging

logger = logging.getLogger(__name__)


class ATMPage:
    """
    Page Object for ATM application
    Provides methods for interacting with ATM interface elements
    """

    # Locators
    WELCOME_HEADING = (By.ID, "welcome-heading")
    INSERT_CARD_BUTTON = (By.ID, "insert-card-btn")
    CARD_READER_STATUS = (By.ID, "card-status")
    
    # PIN Entry
    PIN_INPUT_FIELD = (By.ID, "pin-input")
    PIN_SUBMIT_BUTTON = (By.ID, "pin-submit-btn")
    PIN_ERROR_MESSAGE = (By.ID, "pin-error-msg")
    PIN_ATTEMPTS_REMAINING = (By.ID, "attempts-remaining")
    
    # Transaction Menu
    TRANSACTION_MENU = (By.ID, "transaction-menu")
    WITHDRAW_BUTTON = (By.ID, "withdraw-btn")
    CHECK_BALANCE_BUTTON = (By.ID, "balance-btn")
    TRANSFER_BUTTON = (By.ID, "transfer-btn")
    
    # Withdrawal Screen
    CURRENT_BALANCE_DISPLAY = (By.ID, "current-balance")
    DAILY_LIMIT_DISPLAY = (By.ID, "daily-limit")
    REMAINING_DAILY_LIMIT = (By.ID, "remaining-limit")
    AMOUNT_INPUT_FIELD = (By.ID, "amount-input")
    AMOUNT_SUBMIT_BUTTON = (By.ID, "amount-submit-btn")
    AMOUNT_ERROR_MESSAGE = (By.ID, "amount-error-msg")
    
    # Confirmation Screen
    CONFIRMATION_SCREEN = (By.ID, "confirmation-screen")
    CONFIRMATION_AMOUNT = (By.ID, "confirm-amount")
    CONFIRMATION_BALANCE = (By.ID, "confirm-balance")
    CONFIRM_BUTTON = (By.ID, "confirm-btn")
    CANCEL_BUTTON = (By.ID, "cancel-btn")
    
    # Cash Dispensing
    DISPENSING_MESSAGE = (By.ID, "dispensing-msg")
    TAKE_CASH_MESSAGE = (By.ID, "take-cash-msg")
    
    # Receipt
    RECEIPT_PROMPT = (By.ID, "receipt-prompt")
    RECEIPT_YES_BUTTON = (By.ID, "receipt-yes-btn")
    RECEIPT_NO_BUTTON = (By.ID, "receipt-no-btn")
    PRINTING_MESSAGE = (By.ID, "printing-msg")
    
    # Card Return
    TAKE_CARD_MESSAGE = (By.ID, "take-card-msg")
    THANK_YOU_MESSAGE = (By.ID, "thank-you-msg")
    
    # Error Messages
    INSUFFICIENT_BALANCE_ERROR = (By.ID, "insufficient-balance-error")
    INVALID_AMOUNT_ERROR = (By.ID, "invalid-amount-error")
    DAILY_LIMIT_ERROR = (By.ID, "daily-limit-error")
    CARD_LOCKED_ERROR = (By.ID, "card-locked-error")
    SESSION_TIMEOUT_ERROR = (By.ID, "session-timeout-error")
    
    def __init__(self, driver, wait_timeout=10):
        """
        Initialize ATM Page Object
        
        Args:
            driver: Selenium WebDriver instance
            wait_timeout: Timeout for explicit waits (seconds)
        """
        self.driver = driver
        self.wait = WebDriverWait(driver, wait_timeout)
        logger.info("ATM Page Object initialized")

    def navigate_to_atm(self, url):
        """
        Navigate to ATM application URL
        
        Args:
            url: ATM application URL
        """
        logger.info(f"Navigating to ATM at {url}")
        self.driver.get(url)
        self.wait.until(EC.presence_of_element_located(self.WELCOME_HEADING))
        logger.info("ATM page loaded successfully")

    def is_welcome_screen_displayed(self):
        """
        Check if welcome screen is displayed
        
        Returns:
            bool: True if welcome screen is visible
        """
        try:
            self.wait.until(EC.visibility_of_element_located(self.WELCOME_HEADING))
            logger.info("Welcome screen is displayed")
            return True
        except TimeoutException:
            logger.warning("Welcome screen not displayed")
            return False

    def click_insert_card(self):
        """
        Click the insert card button
        """
        logger.info("Clicking insert card button")
        element = self.wait.until(EC.element_to_be_clickable(self.INSERT_CARD_BUTTON))
        element.click()
        logger.info("Insert card button clicked")

    def wait_for_card_reading(self, timeout=5):
        """
        Wait for card to be read
        
        Args:
            timeout: Maximum wait time in seconds
            
        Returns:
            bool: True if card is read
        """
        logger.info("Waiting for card reading...")
        try:
            self.wait.until(EC.presence_of_element_located(self.PIN_INPUT_FIELD))
            logger.info("Card read successfully")
            return True
        except TimeoutException:
            logger.error("Card reading timeout")
            return False

    def enter_pin(self, pin):
        """
        Enter PIN into the PIN input field
        
        Args:
            pin: PIN to enter (string)
        """
        logger.info(f"Entering PIN: {'*' * len(pin)}")
        pin_field = self.wait.until(EC.presence_of_element_located(self.PIN_INPUT_FIELD))
        pin_field.clear()
        pin_field.send_keys(pin)
        logger.info("PIN entered")

    def submit_pin(self):
        """
        Submit the PIN
        """
        logger.info("Submitting PIN")
        submit_button = self.wait.until(EC.element_to_be_clickable(self.PIN_SUBMIT_BUTTON))
        submit_button.click()
        logger.info("PIN submitted")

    def get_pin_error_message(self):
        """
        Get PIN error message if displayed
        
        Returns:
            str: Error message text or None
        """
        try:
            error_element = self.driver.find_element(*self.PIN_ERROR_MESSAGE)
            message = error_element.text
            logger.warning(f"PIN error message: {message}")
            return message
        except NoSuchElementException:
            return None

    def get_remaining_pin_attempts(self):
        """
        Get remaining PIN attempts
        
        Returns:
            int: Number of remaining attempts or None
        """
        try:
            attempts_element = self.driver.find_element(*self.PIN_ATTEMPTS_REMAINING)
            attempts = int(attempts_element.text)
            logger.info(f"Remaining PIN attempts: {attempts}")
            return attempts
        except (NoSuchElementException, ValueError):
            return None

    def is_transaction_menu_displayed(self):
        """
        Check if transaction menu is displayed
        
        Returns:
            bool: True if transaction menu is visible
        """
        try:
            self.wait.until(EC.visibility_of_element_located(self.TRANSACTION_MENU))
            logger.info("Transaction menu is displayed")
            return True
        except TimeoutException:
            logger.warning("Transaction menu not displayed")
            return False

    def click_withdraw_button(self):
        """
        Click the Withdraw Cash button
        """
        logger.info("Clicking Withdraw Cash button")
        button = self.wait.until(EC.element_to_be_clickable(self.WITHDRAW_BUTTON))
        button.click()
        logger.info("Withdraw button clicked")

    def get_current_balance(self):
        """
        Get current account balance
        
        Returns:
            str: Balance amount (e.g., "$500.00")
        """
        try:
            balance_element = self.wait.until(
                EC.presence_of_element_located(self.CURRENT_BALANCE_DISPLAY)
            )
            balance = balance_element.text
            logger.info(f"Current balance: {balance}")
            return balance
        except TimeoutException:
            logger.error("Could not retrieve current balance")
            return None

    def get_daily_limit(self):
        """
        Get daily withdrawal limit
        
        Returns:
            str: Daily limit amount (e.g., "$500.00")
        """
        try:
            limit_element = self.driver.find_element(*self.DAILY_LIMIT_DISPLAY)
            limit = limit_element.text
            logger.info(f"Daily limit: {limit}")
            return limit
        except NoSuchElementException:
            logger.warning("Daily limit not displayed")
            return None

    def get_remaining_daily_limit(self):
        """
        Get remaining daily withdrawal limit
        
        Returns:
            str: Remaining limit amount (e.g., "$300.00")
        """
        try:
            remaining_element = self.driver.find_element(*self.REMAINING_DAILY_LIMIT)
            remaining = remaining_element.text
            logger.info(f"Remaining daily limit: {remaining}")
            return remaining
        except NoSuchElementException:
            logger.warning("Remaining daily limit not displayed")
            return None

    def enter_withdrawal_amount(self, amount):
        """
        Enter withdrawal amount
        
        Args:
            amount: Amount to withdraw (string or int, e.g., "100")
        """
        logger.info(f"Entering withdrawal amount: ${amount}")
        amount_field = self.wait.until(EC.presence_of_element_located(self.AMOUNT_INPUT_FIELD))
        amount_field.clear()
        amount_field.send_keys(str(amount))
        logger.info("Withdrawal amount entered")

    def submit_amount(self):
        """
        Submit the withdrawal amount
        """
        logger.info("Submitting withdrawal amount")
        submit_button = self.wait.until(EC.element_to_be_clickable(self.AMOUNT_SUBMIT_BUTTON))
        submit_button.click()
        logger.info("Amount submitted")

    def get_amount_error_message(self):
        """
        Get amount error message if displayed
        
        Returns:
            str: Error message text or None
        """
        try:
            error_element = self.driver.find_element(*self.AMOUNT_ERROR_MESSAGE)
            message = error_element.text
            logger.warning(f"Amount error message: {message}")
            return message
        except NoSuchElementException:
            return None

    def is_confirmation_screen_displayed(self):
        """
        Check if confirmation screen is displayed
        
        Returns:
            bool: True if confirmation screen is visible
        """
        try:
            self.wait.until(EC.visibility_of_element_located(self.CONFIRMATION_SCREEN))
            logger.info("Confirmation screen is displayed")
            return True
        except TimeoutException:
            logger.warning("Confirmation screen not displayed")
            return False

    def get_confirmation_amount(self):
        """
        Get amount shown on confirmation screen
        
        Returns:
            str: Amount (e.g., "$100.00")
        """
        try:
            amount_element = self.driver.find_element(*self.CONFIRMATION_AMOUNT)
            amount = amount_element.text
            logger.info(f"Confirmation amount: {amount}")
            return amount
        except NoSuchElementException:
            logger.error("Could not get confirmation amount")
            return None

    def get_confirmation_balance(self):
        """
        Get remaining balance shown on confirmation screen
        
        Returns:
            str: Remaining balance (e.g., "$400.00")
        """
        try:
            balance_element = self.driver.find_element(*self.CONFIRMATION_BALANCE)
            balance = balance_element.text
            logger.info(f"Confirmation balance: {balance}")
            return balance
        except NoSuchElementException:
            logger.error("Could not get confirmation balance")
            return None

    def click_confirm_button(self):
        """
        Click the Confirm button on confirmation screen
        """
        logger.info("Clicking Confirm button")
        button = self.wait.until(EC.element_to_be_clickable(self.CONFIRM_BUTTON))
        button.click()
        logger.info("Confirm button clicked")

    def click_cancel_button(self):
        """
        Click the Cancel button on confirmation screen
        """
        logger.info("Clicking Cancel button")
        button = self.wait.until(EC.element_to_be_clickable(self.CANCEL_BUTTON))
        button.click()
        logger.info("Cancel button clicked")

    def wait_for_cash_dispensing(self, timeout=30):
        """
        Wait for cash to be dispensed
        
        Args:
            timeout: Maximum wait time in seconds
            
        Returns:
            bool: True if cash dispensing completed
        """
        logger.info("Waiting for cash dispensing...")
        try:
            self.wait.until(EC.presence_of_element_located(self.TAKE_CASH_MESSAGE))
            logger.info("Cash dispensed successfully")
            return True
        except TimeoutException:
            logger.error("Cash dispensing timeout")
            return False

    def is_receipt_prompt_displayed(self):
        """
        Check if receipt prompt is displayed
        
        Returns:
            bool: True if receipt prompt is visible
        """
        try:
            self.wait.until(EC.visibility_of_element_located(self.RECEIPT_PROMPT))
            logger.info("Receipt prompt is displayed")
            return True
        except TimeoutException:
            logger.warning("Receipt prompt not displayed")
            return False

    def click_receipt_yes(self):
        """
        Click Yes button to print receipt
        """
        logger.info("Clicking Yes for receipt")
        button = self.wait.until(EC.element_to_be_clickable(self.RECEIPT_YES_BUTTON))
        button.click()
        logger.info("Receipt Yes button clicked")

    def click_receipt_no(self):
        """
        Click No button to skip receipt
        """
        logger.info("Clicking No for receipt")
        button = self.wait.until(EC.element_to_be_clickable(self.RECEIPT_NO_BUTTON))
        button.click()
        logger.info("Receipt No button clicked")

    def wait_for_receipt_printing(self, timeout=10):
        """
        Wait for receipt to be printed
        
        Args:
            timeout: Maximum wait time in seconds
            
        Returns:
            bool: True if receipt printing completed
        """
        logger.info("Waiting for receipt printing...")
        try:
            self.wait.until(EC.presence_of_element_located(self.TAKE_CARD_MESSAGE))
            logger.info("Receipt printed successfully")
            return True
        except TimeoutException:
            logger.error("Receipt printing timeout")
            return False

    def is_take_card_message_displayed(self):
        """
        Check if take card message is displayed
        
        Returns:
            bool: True if take card message is visible
        """
        try:
            self.wait.until(EC.visibility_of_element_located(self.TAKE_CARD_MESSAGE))
            logger.info("Take card message is displayed")
            return True
        except TimeoutException:
            logger.warning("Take card message not displayed")
            return False

    def is_thank_you_message_displayed(self):
        """
        Check if thank you message is displayed
        
        Returns:
            bool: True if thank you message is visible
        """
        try:
            self.wait.until(EC.visibility_of_element_located(self.THANK_YOU_MESSAGE))
            logger.info("Thank you message is displayed")
            return True
        except TimeoutException:
            logger.warning("Thank you message not displayed")
            return False

    def get_insufficient_balance_error(self):
        """
        Get insufficient balance error message
        
        Returns:
            str: Error message or None
        """
        try:
            error_element = self.driver.find_element(*self.INSUFFICIENT_BALANCE_ERROR)
            message = error_element.text
            logger.warning(f"Insufficient balance error: {message}")
            return message
        except NoSuchElementException:
            return None

    def get_daily_limit_error(self):
        """
        Get daily limit exceeded error message
        
        Returns:
            str: Error message or None
        """
        try:
            error_element = self.driver.find_element(*self.DAILY_LIMIT_ERROR)
            message = error_element.text
            logger.warning(f"Daily limit error: {message}")
            return message
        except NoSuchElementException:
            return None

    def get_card_locked_error(self):
        """
        Get card locked error message
        
        Returns:
            str: Error message or None
        """
        try:
            error_element = self.driver.find_element(*self.CARD_LOCKED_ERROR)
            message = error_element.text
            logger.warning(f"Card locked error: {message}")
            return message
        except NoSuchElementException:
            return None

    def get_session_timeout_error(self):
        """
        Get session timeout error message
        
        Returns:
            str: Error message or None
        """
        try:
            error_element = self.driver.find_element(*self.SESSION_TIMEOUT_ERROR)
            message = error_element.text
            logger.warning(f"Session timeout error: {message}")
            return message
        except NoSuchElementException:
            return None

    def wait_for_welcome_screen(self, timeout=5):
        """
        Wait for welcome screen to be displayed (after transaction)
        
        Args:
            timeout: Maximum wait time in seconds
            
        Returns:
            bool: True if welcome screen is displayed
        """
        logger.info("Waiting for welcome screen...")
        try:
            self.wait.until(EC.visibility_of_element_located(self.WELCOME_HEADING))
            logger.info("Welcome screen displayed")
            return True
        except TimeoutException:
            logger.warning("Welcome screen not displayed")
            return False

    def take_screenshot(self, filename):
        """
        Take a screenshot of current screen
        
        Args:
            filename: Filename to save screenshot
        """
        logger.info(f"Taking screenshot: {filename}")
        self.driver.save_screenshot(filename)
        logger.info("Screenshot saved")
