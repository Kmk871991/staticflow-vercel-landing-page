-- Drop existing table if it exists
DROP TABLE IF EXISTS contact_submissions;

-- Create the contact_submissions table with proper structure
CREATE TABLE contact_submissions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    service TEXT NOT NULL,
    message TEXT,
    status TEXT DEFAULT 'new',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_contact_submissions_created_at ON contact_submissions(created_at DESC);
CREATE INDEX idx_contact_submissions_email ON contact_submissions(email);
CREATE INDEX idx_contact_submissions_status ON contact_submissions(status);

-- Enable Row Level Security (RLS)
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (you can restrict this later)
CREATE POLICY "Allow all operations on contact_submissions" ON contact_submissions
    FOR ALL USING (true) WITH CHECK (true);

-- Insert some sample data for testing
INSERT INTO contact_submissions (name, email, service, message, status) VALUES
    ('John Doe', 'john@example.com', 'fundraising', 'Interested in Series A funding for my tech startup', 'new'),
    ('Jane Smith', 'jane@example.com', 'cfo', 'Need virtual CFO services for financial planning', 'new'),
    ('Mike Johnson', 'mike@example.com', 'fund-accounting', 'Looking for fund accounting and compliance services', 'new');

-- Verify the table was created successfully
SELECT 'Table created successfully' as status, COUNT(*) as sample_records FROM contact_submissions;
