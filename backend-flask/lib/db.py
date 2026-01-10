import os
from supabase import create_client, Client

#url: str = os.environ.get("SUPABASE_URL")
url="https://fmzumjonjqlxiktmfqvb.supabase.co"
#key: str = os.environ.get("SUPABASE_KEY")
key="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZtenVtam9uanFseGlrdG1mcXZiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgwMDU0OTMsImV4cCI6MjA4MzU4MTQ5M30.0_B1BWlUDiVCDR1nmjswQZeJb_MPKPMMG6ZuuMjqyqw"
supabase: Client = create_client(url, key)

response = (
    supabase.table('USER')
    .select("*")
    .execute()
)

print(response)