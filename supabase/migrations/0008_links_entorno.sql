-- She can share with more people than a partner: a mentor, a colleague, a friend. Each link now says
-- who it is for (`audience`, which picks the copy: the client reads it from the link's path, /pareja/
-- or /entorno/, so partner_view() does not change) and carries a name of her own to tell them apart.
-- Several links can be active at once; she revokes each one separately. Existing links are 'pareja'.
alter table public.partner_links
  add column audience text not null default 'pareja' check (audience in ('pareja', 'entorno')),
  add column label text check (char_length(label) <= 40);
