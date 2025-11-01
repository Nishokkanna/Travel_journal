-- Create trips table
CREATE TABLE IF NOT EXISTS trips (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  city VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  cover_photo_url TEXT,
  location JSONB,
  categories JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_trips_user_id ON trips(user_id);
CREATE INDEX IF NOT EXISTS idx_trips_date ON trips(date);

-- Enable Row Level Security (RLS)
ALTER TABLE trips ENABLE ROW LEVEL SECURITY;

-- Create RLS policy: Users can only see their own trips
CREATE POLICY "Users can view their own trips" ON trips
  FOR SELECT
  USING (auth.uid() = user_id);

-- Create RLS policy: Users can insert their own trips
CREATE POLICY "Users can insert their own trips" ON trips
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create RLS policy: Users can update their own trips
CREATE POLICY "Users can update their own trips" ON trips
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create RLS policy: Users can delete their own trips
CREATE POLICY "Users can delete their own trips" ON trips
  FOR DELETE
  USING (auth.uid() = user_id);

