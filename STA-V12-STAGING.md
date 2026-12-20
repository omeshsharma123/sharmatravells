# STA V12 WhatsApp-first release

Approved for production on 2026-12-21. Existing source is preserved in the repository and the original main commit is retained by backup-before-sta-v12-2026-12-21. `npm run build` copies public assets and the new multi-page frontend into dist. The public booking form creates a WhatsApp draft and does not save customer data to Google Sheets. The private backend and spreadsheet configuration are not included. Direct enquiry capture requires a separately secured backend and testing.
