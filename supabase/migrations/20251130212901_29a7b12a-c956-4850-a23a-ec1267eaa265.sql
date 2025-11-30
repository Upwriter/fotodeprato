-- Add background_type column to photos table
ALTER TABLE public.photos
ADD COLUMN background_type TEXT;

-- Add check constraint for valid background types
ALTER TABLE public.photos
ADD CONSTRAINT valid_background_type 
CHECK (background_type IS NULL OR background_type IN ('none', 'rustic_wood', 'white_marble', 'neutral_concrete', 'dark_stone'));