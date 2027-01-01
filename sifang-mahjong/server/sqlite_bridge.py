#!/usr/bin/env python3
"""Private subprocess: one SQLite connection, JSON lines over stdio."""
import json, os, sqlite3, sys
os.umask(0o077)
con = sqlite3.connect(sys.argv[1], timeout=5, isolation_level=None)
con.row_factory = sqlite3.Row
con.execute("PRAGMA journal_mode=WAL")
con.execute("PRAGMA busy_timeout=5000")
con.execute("CREATE TABLE IF NOT EXISTS rooms(code TEXT PRIMARY KEY NOT NULL, rev INTEGER NOT NULL, updated INTEGER NOT NULL, data TEXT NOT NULL)")
con.execute("CREATE INDEX IF NOT EXISTS by_updated ON rooms(updated)")
def execute(q):
    cur=con.execute(q["sql"],q["args"])
    if q["kind"]=="first":
        v=cur.fetchone()
        return dict(v) if v is not None else None
    if q["kind"]=="all":
        return {"success":True,"results":[dict(v) for v in cur.fetchall()]}
    return {"success":True,"meta":{"changes":max(cur.rowcount,0)}}
for line in sys.stdin:
    q=None
    try:
        q=json.loads(line)
        result=execute(q)
        r={"id":q["id"],"ok":True,"result":result}
    except Exception as e:
        r={"id":q.get("id") if isinstance(q,dict) else None,"ok":False,"error":str(e)}
    sys.stdout.write(json.dumps(r,ensure_ascii=False)+"\n")
    sys.stdout.flush()
con.close()
