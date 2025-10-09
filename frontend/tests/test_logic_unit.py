import unittest
from logic.data_processor import get_current_value
from logic.predictor import get_predictions


class TestLogicUnit(unittest.TestCase):
    def test_get_current_value(self):
        result = get_current_value()
        self.assertIsInstance(result, dict)

    def test_get_predictions(self):
        result = get_predictions()
        self.assertIsInstance(result, dict)
