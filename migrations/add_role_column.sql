-- Add role column to users table
ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'USER';

-- Update existing admin user if exists
UPDATE users 
SET role = 'ADMIN' 
WHERE email = 'lawrenceimana108@gmail.com';
