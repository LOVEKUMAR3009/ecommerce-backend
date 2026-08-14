ALTER TABLE categories
ADD CONSTRAINT categories_name_parent_unique
UNIQUE NULLS NOT DISTINCT (name, parent_id);