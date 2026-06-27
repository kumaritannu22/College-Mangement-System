import sqlite3
import os
import sys

DB_PATH = r"c:\Users\HP\collage magament system\backend\database.sqlite"

if not os.path.exists(DB_PATH):
    print(f"Database file not found: {DB_PATH}")
    sys.exit(1)

con = sqlite3.connect(DB_PATH)
cur = con.cursor()
cur.execute("SELECT name, type FROM sqlite_master WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%' ORDER BY name;")
rows = cur.fetchall()
if not rows:
    print('No tables or views found in the database.')
else:
    print('Tables and views:')
    for name, typ in rows:
        print(f"- {name} ({typ})")
con.close()
