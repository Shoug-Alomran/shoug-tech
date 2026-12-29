"""The character entities taught in SE371 Chapter 2, slide 28. Nothing else: the user asked for course content only."""

ITEMS = [
    ("lt", 60, "Less than"), ("gt", 62, "Greater than"), ("nbsp", 160, "Space that never breaks"),
    ("copy", 169, "Copyright"), ("euro", 8364, "Euro"), ("trade", 8482, "Trademark"),
]
CODE = "<p>&copy; 2026 Shoug&trade;</p>\n<p>5 &lt; 10, &#8364;10</p>\n<p>Kept:&nbsp;&nbsp;&nbsp;three spaces</p>"
