# Axon Global launch checklist

- [ ] Verify the legal company name, address, email and phone.
- [ ] Register `axonglobal.lk` through the official LK Domain Registry (subject to availability).
- [ ] Create Supabase project.
- [ ] Run `supabase/schema.sql`.
- [ ] Add Supabase URL and anon key to `.env.local`.
- [ ] Test quote submission.
- [ ] Create owner account and promote it to `admin` using the SQL in README.
- [ ] Test staff shipment creation and customer assignment.
- [ ] Test public tracking with a non-sensitive test shipment.
- [ ] Test customer portal isolation (customer A must not see customer B's shipments).
- [ ] Deploy to Vercel.
- [ ] Configure production domain and Supabase Auth redirect URLs.
- [ ] Configure SMTP, backups, rate limiting and privacy/terms pages before public launch.
- [ ] Complete security review before storing actual customer documents or shipment records.