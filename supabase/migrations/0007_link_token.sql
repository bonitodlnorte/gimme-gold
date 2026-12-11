-- She can see and copy her active partner link again, instead of having to replace it. That needs
-- the token itself, not only its hash. It is readable only by its owner (the "own partner links"
-- RLS policy); the partner RPCs keep looking links up by token_hash. Links created before this
-- have no token: they keep working, and can only be replaced.
alter table public.partner_links add column token text;
