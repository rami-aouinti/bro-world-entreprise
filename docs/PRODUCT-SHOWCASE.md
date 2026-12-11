# Product showcase
The public homepage shows the first approved screenshot for each product. The detail page shows all approved screenshots for that product. Empty galleries are not rendered. Images are local, lazy loaded, preserve aspect ratio and support an accessible Material UI enlargement dialog.
## Add genuine screenshots
1. Capture the actual running product with demo data only. Review for personal data, customer information, credentials, API tokens, browser tabs and internal URLs. Do not capture private production records.
2. Save an optimized PNG, JPEG (.jpg) or WebP under public/showcase/ (maximum 2 MiB per file).
3. Add a record to app/solutions/showcase.json with product (commerce, shopware, crm, workspace, helpdesk, connect), file, actual pixel width and height, and title, alt, description objects each containing en, de and fr. Use a lowercase safe filename. Confirm the right to publish the screenshot.
4. Run npm run test:showcase, npm run build and npm run test:ux. Review the lightbox and captions manually in all locales.
5. Commit reviewed assets and deploy using the existing release process.
The initial manifest is intentionally empty: no verified product screenshots were found in the inspected repository paths. This lot does not capture live websites, add media slots to the CMS, or publish anything automatically.
