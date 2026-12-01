import unittest
import importlib.util
from pathlib import Path
spec = importlib.util.spec_from_file_location("match_google_places", Path(__file__).with_name("match-google-places.py"))
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
matches = module.matches

class MatchTests(unittest.TestCase):
    def setUp(self):
        self.row = {"n": "Costanera Mar", "a": "Av. Costanera Nº 2429", "l": "San Clemente del Tuyú"}
        self.place = {"id": "verified-fixture", "displayName": {"text": "Hotel Costanera Mar"}, "formattedAddress": "Av. Costanera 2429, San Clemente del Tuyú", "addressComponents": [{"longText": "2429", "types": ["street_number"]}, {"longText": "Avenida Costanera", "types": ["route"]}], "location": {"latitude": -36.36, "longitude": -56.72}}
    def test_exact_name_address_locality(self):
        self.assertTrue(matches(self.row, self.place))
    def test_similar_name_is_not_a_match(self):
        self.place["displayName"]["text"] = "Costanera Hotel"
        self.assertFalse(matches(self.row, self.place))
    def test_same_number_on_different_street_is_not_a_match(self):
        self.place["addressComponents"][1]["longText"] = "Calle 1"
        self.assertFalse(matches(self.row, self.place))
    def test_wrong_town_is_not_a_match(self):
        self.place["formattedAddress"] = "Av. Costanera 2429, San Bernardo"
        self.assertFalse(matches(self.row, self.place))
    def test_missing_street_number_is_pending(self):
        self.place["addressComponents"] = []
        self.assertFalse(matches(self.row, self.place))

if __name__ == "__main__":
    unittest.main()
