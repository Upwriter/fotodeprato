-- Add Instagram-related columns to combo_photos table
ALTER TABLE combo_photos 
ADD COLUMN instagram_optimized_url text,
ADD COLUMN instagram_captions text[];