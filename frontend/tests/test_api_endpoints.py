import unittest
from app import app


class TestAPIEndpoints(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def test_valoractual_endpoint(self):
        response = self.client.get("/valoractual")
        self.assertEqual(response.status_code, 200)
        self.assertIn("current_value", response.get_json())

    def test_predictions_endpoint(self):
        response = self.client.get("/predictions")
        self.assertEqual(response.status_code, 200)
        self.assertIn("predictions", response.get_json())
