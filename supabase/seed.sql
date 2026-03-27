-- Seed data for VIP Invitations
-- Run this in your Supabase SQL Editor AFTER running schema.sql

INSERT INTO guests (slug, name, title, status)
VALUES 
  ('germien', 'Germien Amer', 'Corporate Communication Expert', 'pending'),
  ('ahmed', 'Ahmed Ali', 'CEO, PR Innovators', 'pending'),
  ('sarah', 'Sarah Smith', 'Director of Public Relations', 'pending'),
  ('vip-guest', 'Distinguished Guest', 'Media Professional', 'pending');
