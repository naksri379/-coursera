"""Unit tests for the counter service."""
from unittest import TestCase

from service.counter import add


class TestCounter(TestCase):
    """Test cases for add()."""

    def test_add(self):
        """It should add two numbers."""
        self.assertEqual(add(1, 2), 3)
