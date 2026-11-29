# Production migration and rollback procedure

Use this procedure after reviewing PR #39 and receiving explicit approval for the corresponding operations. The completed rehearsal used disposable records and object storage. The public site currently serves file mode.

## Read-only preparation

1. Record the live Worker version, main commit, file-mode configuration and deployed catalogue digest. Record the expected six slugs, showing and application behavior, order, 54 gallery references and 39 local asset hashes from the rehearsed candidate. Start from the same catalogue or repeat the comparison for a newer reviewed release.
2. From an authorized Cloudflare terminal, export the full production D1 database to private storage and record the backup timestamp or Time Travel bookmark. Check that the export includes the current schema, `properties`, `media` and `activity`; rehearse restore to an isolated database. Inventory private R2 object keys and content metadata, copy them to separate private backup storage, and verify counts and sample checksums. Confirm that referenced upload keys can be recovered. D1 recovery does not restore R2.
3. Run an authorized **read-only** query for `SELECT * FROM properties ORDER BY slug` and extract the result rows as a JSON array. Keep the export, backups, draft contents and generated SQL in restricted storage outside Git. See the [inventory report](README.md#inventory-and-reconciliation) for the exact fields. A Wrangler invocation with authenticated read access is:

   ```sh
   umask 077
   mkdir -p .wrangler/cms-review
   npx wrangler d1 execute oaktown-properties --remote --json \
     --command 'SELECT * FROM properties ORDER BY slug' > .wrangler/cms-review/d1-query.json
   node --input-type=module -e 'import fs from "node:fs"; const q=JSON.parse(fs.readFileSync(".wrangler/cms-review/d1-query.json","utf8")); if(!q[0]?.success || !Array.isArray(q[0].results)) throw new Error("Check the read-only query response"); fs.writeFileSync(".wrangler/cms-review/rows.json",JSON.stringify(q[0].results),{mode:0o600});'
   node scripts/reconcile-cms.mjs .wrangler/cms-review/rows.json .wrangler/cms-review
   ```

   Exit status 2 means there are unresolved rows. Compare each existing published and private draft field in `rows.json` with the proposed record in `candidate.json` in a restricted workspace. Keep legitimate staff edits. If an edit is intended for the first database-mode release, verify it and agree on the exact reviewed publication snapshot before regenerating the plan. Confirm separately if an archived or draft-only CMS row with a matching slug should become published. Resolve any extra published records through an authorized decision. Put only reviewed slug-to-fingerprint pairs in a private `approvals.json` and pass it as the third argument to the planner. The planner writes an apply statement only when every conflict is resolved. A size error needs a separate bound-parameter D1 rehearsal.

## Apply and cut over after approval

1. Deploy the reviewed CMS code with production still in file mode. Verify production remains live, the authorized custom-domain sign-in works, and the CMS mode notice is accurate. Keep previews isolated from production resources. Pause staff edits briefly for the reviewed cutover and take a final fresh export. Confirm that the generated plan uses that export and approved exact fingerprints. The existing seed does not participate in this operation.
2. Apply the reviewed `reconcile.sql` to the intended production D1 only after explicit approval. The statement guards the full property snapshot and returns affected slug/version pairs. Compare the returned number with `expectedWrites`. A zero-write stale result calls for a new review. Preserve the result and operator/time/approval record privately with the backup. Review the six resulting published snapshots, preserved private drafts and unchanged private upload references while the public website is still in file mode. Keep the staged repository-backed photographs in the deployment for as long as D1 references them.
3. After review, explicitly change `PUBLIC_CATALOGUE_SOURCE` to `database` in the production deployment configuration and deploy that reviewed change. Confirm `GET /api/properties` returns database mode and the intended six rows, fields and 54 ordered photos in the approved order. Verify the English and Spanish collection, property routes, inquiry/apply behavior, main photos, gallery focus and controls, and contact-only Troutwood on desktop and mobile. Confirm one authorized staff sign-in and verify anonymous admin/media responses. Check from a fresh browser session as well as an already-open session after reload.
4. Check caching and image behavior. The catalogue API uses `no-store` and is loaded on entry. Staff drafts never replace a public snapshot. Repository images retain their URLs and hashes. The Madison CDN URLs remain as referenced. An R2 image is public only while referenced by a published snapshot and can remain cached for up to 60 seconds after archiving. Check the primary photo and ordering after publish. Leave the protected admin and public navigation routes under their intended policies.

## Rollback

Switch the deployment back to explicit `PUBLIC_CATALOGUE_SOURCE=file` or roll back to the recorded file-mode Worker version. Verify the live API returns file mode, the file catalogue hash matches the checkpoint, and the six routes, gallery order and photo loads recover. The source rollback leaves the prepared D1 and private uploads available for diagnosis. Record the reason and version in the release log. A D1 or R2 restore is a separate approved operation if database or objects were damaged. Rehearse restoration against the paired private exports before considering production restore.

**NEXT STEP** The Cloudflare owner runs the read-only export and reviews the existing Access application’s hostname/path entries. Ravi then compares that private export with the approved catalogue and records per-row decisions before any write or cutover. Leslie completes a real email-code sign-in after the owner verifies the approved hostname coverage.
