# Production migration and rollback procedure

Use this procedure after reviewing PR #39 and receiving explicit approval for the corresponding operations. The completed rehearsal used disposable records and object storage. The public site currently serves file mode.

## Read-only preparation

1. Record the live Worker version, main commit, file-mode configuration and catalogue digest. The rehearsed baseline is `0a959ea60b17e41e61aad91453b4406c1570fbd6` with six slugs and photo counts of 19, 17, 9, 15, 8 and 35 in catalogue order. Check the 103 full-image and 103 thumbnail digests and rerun the comparison for any newer reviewed release. [Inventory report](README.md#inventory-and-reconciliation)
2. From a Cloudflare terminal with authorized read access, run `SELECT * FROM properties ORDER BY slug` and extract the result rows as a JSON array. Keep the export, backups, draft contents and generated SQL in restricted storage outside Git. Use this Wrangler invocation to generate the private planner inputs.

   ```sh
   umask 077
   mkdir -p .wrangler/cms-review
   npx wrangler d1 execute oaktown-properties --remote --json \
     --command 'SELECT * FROM properties ORDER BY slug' > .wrangler/cms-review/d1-query.json
   node --input-type=module -e 'import fs from "node:fs"; const q=JSON.parse(fs.readFileSync(".wrangler/cms-review/d1-query.json","utf8")); if(!q[0]?.success || !Array.isArray(q[0].results)) throw new Error("Check the read-only query response"); fs.writeFileSync(".wrangler/cms-review/rows.json",JSON.stringify(q[0].results),{mode:0o600});'
   node scripts/reconcile-cms.mjs .wrangler/cms-review/rows.json .wrangler/cms-review
   ```

   Exit status 2 lists unresolved rows. Compare existing published and private draft fields against `candidate.json` in the restricted workspace. Preserve legitimate staff edits. If an edit belongs in the first database-mode release, agree on the exact approved public snapshot and rerun the comparison. Decide separately whether a matching archived or draft-only row should become published, and reconcile any additional published rows. Pass only reviewed slug-to-fingerprint pairs in a private `approvals.json` as the planner’s third argument. A statement over D1’s size limit requires a separate bound-parameter rehearsal.

3. Before the approved cutover, export the full production D1 database to restricted backup storage and record the timestamp, Cloudflare database identifier and Time Travel bookmark if available. Include the schema and `properties`, `media` and `activity`. Take a paired read-only R2 object inventory with keys, lengths, content types and available checksums, and copy the objects to separate private backup storage. Restore both backups to isolated resources to check table counts, referenced object recovery and sample checksums. D1 and R2 use separate recovery procedures.
4. Confirm the existing Cloudflare Access application covers the intended admin hostname and both `/admin` and `/api/admin` with their descendant paths. Match the configured audience and retain the approved email-code policy. Leslie visits the approved admin URL and enters her own code. Confirm the listing screen and an authenticated `/api/admin/session`, then verify that anonymous admin requests and private uploads stay protected and that public routes remain reachable. Get separate approval before changing Access coverage. Current anonymous custom-domain requests return Worker HTTP 401 without the Access redirect.

## Apply and cut over after approval

1. Deploy the reviewed CMS code with production still in file mode. Verify production remains live, the authorized custom-domain sign-in works, and the CMS mode notice is accurate. Keep previews isolated from production resources. Pause staff edits briefly for the reviewed cutover and take a final fresh export. Confirm that the generated plan uses that export and approved exact fingerprints. The existing seed does not participate in this operation.
2. Apply the reviewed `reconcile.sql` to the intended production D1 only after explicit approval. The statement guards the full property snapshot and returns affected slug/version pairs. Compare the returned number with `expectedWrites`. A zero-write stale result calls for a new review. Preserve the result and operator/time/approval record privately with the backup. Review the six resulting published snapshots, preserved private drafts and unchanged private upload references while the public website is still in file mode. Keep the staged repository-backed photographs in the deployment for as long as D1 references them.
3. After review, explicitly change `PUBLIC_CATALOGUE_SOURCE` to `database` in the production deployment configuration and deploy that reviewed change. Confirm `GET /api/properties` returns database mode, the reviewed six rows and all 103 full-size photo references in order. Verify English and Spanish at desktop and mobile widths, the complete gallery and thumbnail selection, contact-only Troutwood, showing and application links, and staff sign-in. Check in a fresh session and an already-open session after reload.
4. Check caching and images. The catalogue API uses `no-store`. Published snapshots control public inventory, and approved repository originals retain their URLs, hashes and thumbnail mapping. Published R2 images can remain cached for up to 60 seconds after archiving. Verify the primary photo and order after approved publishes.

## Rollback

If parity checks or access regress, restore explicit `PUBLIC_CATALOGUE_SOURCE=file` or roll back to the recorded file-mode Worker version. Verify the live API returns file mode, the file catalogue hash matches the checkpoint, and all six routes, 103 gallery images and thumbnails recover in order. The source rollback leaves D1 and private uploads available for diagnosis. Record the reason and deployed version. Any D1 or R2 restore requires separate approval and verification against the paired backup rehearsal.

**NEXT STEP** The Cloudflare owner runs the read-only D1 query in step 2 and makes the resulting private `rows.json` available to Ravi for the offline conflict review.
