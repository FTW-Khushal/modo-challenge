
CREATE TABLE vehicles (
    id                   INTEGER          PRIMARY KEY,
    make                 VARCHAR(100)     NOT NULL CHECK,
    model                VARCHAR(100)     NOT NULL CHECK,
    year                 SMALLINT         NOT NULL
                             CHECK (year >= 1900 AND year <= EXTRACT(YEAR FROM NOW())::SMALLINT + 2),
    colour               VARCHAR(50),
    -- I assume Location is foreign key — references a locations table
    location_id          INTEGER          NOT NULL,
    location_description VARCHAR(255),
    created_at           TIMESTAMPTZ      NOT NULL DEFAULT NOW(),
    updated_at           TIMESTAMPTZ      NOT NULL DEFAULT NOW()
);

CREATE INDEX index_vehicles_location_id ON vehicles (location_id);


-- Notes on design decisions
-- 1. location_description is nullable — two records in the dataset have
--    location_id but no description; 
-- 2. The CHECK on year uses EXTRACT so the upper bound stays valid
--    without manual updates.
-- 3. color is unconstrained by a lookup table here; a color reference
--    table could be added later for normalisation.
