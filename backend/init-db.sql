-- Initialize database with some sample data
-- This script runs when PostgreSQL container starts

-- Create extension for UUID generation if not exists
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";