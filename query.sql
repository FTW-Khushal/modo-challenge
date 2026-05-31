WITH ordered AS (
    SELECT
        b.car_id,
        b.started_at,
        b.ended_at,
        LAG(b.ended_at) OVER (PARTITION BY b.car_id ORDER BY b.started_at) AS prev_end
    FROM bookings b
    JOIN vehicles v ON v.id = b.car_id
    WHERE v.location_id IN (3, 4, 5)
),
gaps AS (
    SELECT
        car_id,
        GREATEST(COALESCE(prev_end, TIMESTAMPTZ '2026-04-15'), TIMESTAMPTZ '2026-04-15') AS avail_start,
        started_at AS avail_end
    FROM ordered

    UNION ALL

    SELECT
        v.id,
        GREATEST(COALESCE(MAX(b.ended_at), TIMESTAMPTZ '2026-04-15'), TIMESTAMPTZ '2026-04-15'),
        TIMESTAMPTZ '9999-12-31 00:00:00+00'
    FROM vehicles v
    LEFT JOIN bookings b ON b.car_id = v.id
    WHERE v.location_id IN (3, 4, 5)
    GROUP BY v.id
)
SELECT *
FROM gaps
WHERE avail_end - avail_start >= INTERVAL '8 hours'
ORDER BY avail_start, car_id
LIMIT 1;

-- After few iteration i fixed on this answer it will give the correct result on available data but it still mi
-- Edge cases it would miss 
-- Overlapping bookings : If two bookings overlap, LAG produces a negative gap which passes the date filter but is nonsense 
-- Same-car bookings : at wrong location Fixed by the JOIN vehicles location filter
-- Search start in the middle of an active booking : A car booked Apr 14 → Apr 16 would show a gap starting Apr 16, which is correct, but if you wanted to know it's currently booked on Apr 15 that's not surfaced
