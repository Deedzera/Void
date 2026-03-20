-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table
CREATE TABLE users (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT DEFAULT 'user' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create licenses table
CREATE TABLE licenses (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  owner_id UUID REFERENCES users(id),
  product_id TEXT,
  duration_days INT,
  expires_at TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'unused' CHECK (status IN ('unused', 'active', 'expired', 'banned')),
  hwid TEXT,
  os TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create access_logs table
CREATE TABLE access_logs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  license_id UUID REFERENCES licenses(id),
  ip TEXT,
  event TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
