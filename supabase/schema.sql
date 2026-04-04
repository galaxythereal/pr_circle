-- VIP Invitations Schema

-- Create an ENUM type for RSVP status
CREATE TYPE rsvp_status AS ENUM ('pending', 'attending', 'declined');

-- Create the guests table
CREATE TABLE guests (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,       -- Example: 'john-doe-123' used in URL /[slug]
    name TEXT NOT NULL,              -- VIP's full name to display on the invite
    title TEXT,                      -- e.g., 'CEO, Company XYZ'
    status rsvp_status DEFAULT 'pending' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Note: In a production app you might want Row Level Security (RLS)
-- For this simple read/update via anon key setup:
ALTER TABLE guests ENABLE ROW LEVEL SECURITY;

-- Allow public read access (so anyone with the link can view the invite)
CREATE POLICY "Allow public read access to guests" 
ON guests FOR SELECT 
TO public 
USING (true);

-- Allow public update access (so anyone with the link can RSVP)
-- Note: In a stricter environment, you would use a secure token or only allow updating specific fields
CREATE POLICY "Allow public update access to guests" 
ON guests FOR UPDATE 
TO public 
USING (true)
WITH CHECK (true);

-- Allow public insert access (for the admin dashboard demo)
CREATE POLICY "Allow public insert access to guests" 
ON guests FOR INSERT 
TO public 
WITH CHECK (true);
