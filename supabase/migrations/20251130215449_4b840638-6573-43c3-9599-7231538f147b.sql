-- Add instagram_captions column to photos table
ALTER TABLE public.photos
ADD COLUMN instagram_captions TEXT[] DEFAULT NULL;

-- Add instagram_optimized_url column to store 1080x1080 version
ALTER TABLE public.photos
ADD COLUMN instagram_optimized_url TEXT DEFAULT NULL;