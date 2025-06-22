-- Drop the table if it exists and recreate it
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
CREATE INDEX idx_contact_submissions_status ON contact_submissions(status);
CREATE INDEX idx_contact_submissions_email ON contact_submissions(email);

-- Insert some test data
INSERT INTO contact_submissions (name, email, service, message) VALUES 
('Test User', 'test@example.com', 'fundraising', 'This is a test submission'),
('Jane Doe', 'jane@example.com', 'cfo', 'Interested in virtual CFO services');

-- Grant necessary permissions (adjust as needed for your setup)
-- ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
