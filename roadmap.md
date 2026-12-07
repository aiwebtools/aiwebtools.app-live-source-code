# Roadmap

## December 7 (later) shuffle memory, Top Used tags and bot health review — do not publish
- [x] Channel rescan: still 666 Videos / 482 Shorts, every public upload already on the site; nothing new to add.
- [x] Starter video and all three music players skip the last 40 openers seen on the device; four fresh homepage loads gave four different starter clips.
- [x] Top Used: `top_used_bots` table refreshes itself hourly from successful replies (30 days); gold tag plus "Most used right now" panel in the studio side list, header bot menu and /gpts. Checked desktop side list and 443px directory with the built-in snapshot (live read blocked while Supabase is paused).
- [x] Chat log review (7 days): 5,101 good replies; 3,884 "browser could not start its voice" reports, 126 picture-backup failures, 29 dropped replies, 4 web-search failures.
- [ ] Blocked by the Supabase pause (HTTP 402): live tests of file upload, image analysis, web search and voices; reading the live Top Used list in the browser.
- [ ] ElevenLabs: 29,985 of 30,000 characters used, reset about December 21; no new bot recordings can be generated before then.
- [ ] Decide with Master how to cut voice data transfer (very long replies read aloud automatically are the likely main source; not measured).

## December 7 new songs, phone chat fit and sign-in outage — do not publish
- [x] Channel audit 666 Videos / 482 Shorts: five new songs added to the shared music source (763 music, 44 audiobooks, none missing); two podcast episodes (n75wjcYTcJo, kSHw45EXJ84) stay out of music. 49 catalog checks pass.
- [x] Phone chat room: one-line identity bar, compact two-row tools and shorter message box; checked at 443x695 and 360x640 on the empty room only.
- [x] Google sign-in shows an in-page notice instead of the raw white error page when the account service is paused.
- [x] Same rule elsewhere: email sign-in/sign-up, bot replies, bot page/directory loading and account saving now show a plain notice through `serviceNotice.ts` instead of the host's billing text or "Failed to fetch"; Care Bot, services intake and voice/sound studios already showed their own plain wording or a local fallback (code read). Phone send verified at 443px and 360px.
- [ ] Supabase project is restricted (exceed_egress_quota, HTTP 402 on auth and data): sign-in, bot replies, voices and saved data stay down until Master upgrades the Supabase plan/removes the spend cap or the quota resets. Then find and reduce the largest transfer sources.
- [ ] Listening check for crackle and a real reply in the phone chat layout: blocked by YouTube bot check and the Supabase restriction.

## December 6 music, audiobook and sound audit — do not publish
- [x] Master confirmed all five date-only December 4/5 uploads are music; added them without inventing names.
- [x] Public channel audit: 666 Videos / 477 Shorts (1,143 uploads); eleven missing music uploads added to the shared source, all 44 public audiobook recordings already present. Hidden one confirmed 404 song; retained three unlisted songs with successful oEmbed responses.
- [x] Excluded 98 clearly identified commentary/demo/non-song recordings from all shared music queues; preserved every source record and multipart book order. Music has 758 eligible records, not a claim that every ambiguous clip was individually heard.
- [x] Theater, pinned and book-area queues reshuffle per visit/round and avoid previous opening IDs; opening music also avoids its previous clip. Desktop 1919px and phone 430px fresh theater starts differ; ordered Part One → Part Two completion-event checks pass.
- [x] Removed pinned background pause/play loops and repeated gesture play commands; startup retries stop after playback starts. 38 focused regressions / 2,233 assertions pass; preview build OK, zero page errors in checked theater/book flows.
- [ ] Full listening check for reported crackle and individually verifying ambiguous older footage: blocked by YouTube “Sign in to confirm you're not a bot” in the test browser. Actual video time remained zero on final desktop/phone tests; catalog selection/order verified, clean sound not claimed.

## December 5 channel additions and Library of Bastians — do not publish
- [x] Full channel audit (661 Videos / 471 Shorts): nine missing music uploads added to the shared music catalog; no new audiobooks. 42 catalog checks pass; music page lists and loads the new videos.
- [x] December 6 resolution: 94qn8zWMyOo is now titled The Star Scribe — Spiral Light and mvwQkGmC9qM Ancient — Clip, both added; Hng_A12fYH4 (movie moment) and 3_jsSNXHcts (commentary) remain outside music.
- [x] Activate Library of Bastians in all three menus and the footer using Master's exact https://libraryofbastian.lovable.app/?utm_id=9775; exact-destination test and desktop menu opening pass, desktop/phone footer screenshots checked.
- [ ] Phone menu click verification: existing menu positions the last link below the 844px viewport during automated scrolling; footer is available. No unrelated menu layout edits retained.

## November 24 music and audiobook separation — do not publish
- [x] November 26 follow-up: fully expanded both channel tabs (657 Videos / 467 Shorts) and checked the official latest-upload feed; all 1,124 public uploads already have source records, with no newer upload after November 23 and no missing music or audiobook IDs to add.
- [x] Audit the complete public YouTube Videos and Shorts listings; preserve four existing music records not currently public rather than deleting them.
- [x] Exclude audiobook and tool-advertisement uploads from all shared music queues without deleting source records; all 247 public uploads outside the players are explicit promotions, with 833 public music tracks and 44 public audiobooks in their correct collections.
- [x] Group audiobook parts in numeric order and automatically play the next part only after completion.
- [x] Run 28 catalog/playback regressions (1,412 assertions); desktop/phone checks select and play Beyond The Stars and Orin Asks, keep Orin out of music, show settled players and report zero page errors. No catalog edits were needed; not published.

## November 23 SEO and sitemap update — Master publishes
- [ ] Audit public route coverage and regenerate the existing sitemap without changing directory records or layout.
- [ ] Correct unsupported sitemap freshness dates; use authoritative page-specific blog updates only.
- [ ] Validate XML, unique links, public route coverage and served sitemap files; run focused regressions. Do not publish.

## November 21 multi-bot verification and missing ElevenLabs recordings — do not publish
- [x] Audited 1,542 live bots: every bot resolves a supported lifelike cast across 11 base voices; 1467 use automatic character casting, not MIDI. 362 website recordings and 363 stored recordings preserved; 113 website recordings match the currently selected cast. Shared base IDs are not 1,542 unique synthesized voices.
- [x] Time Machine/Fable desktop, Mary Magdalene/Shimmer phone and Einstein/Echo tablet: real Bionic replies, non-silent Lovable audio, replay, simulated confirmed-credit fallback to the best installed natural voice, and hosted recovery pass. Fixed structured 402 errors arriving inside an already-open voice stream. Firefox checks inconclusive (introduction overlay/no audio during test); WebKit crashed before studio mounted. Physical microphones and all-device listening remain unverified.
- [ ] Generate missing personalized ElevenLabs recordings only with available account credits. Blocked: 40,000 of 40,000 credits used; next reset November 21 at 16:33:54 UTC.
- [x] 42 regressions pass, screenshots reviewed, build OK; no publication. Missing recordings cannot be completed before the provider reset; no automatic work runs after this turn.

## November 21 bot sound, read-aloud and unlimited use — do not publish
- [x] Remove the artificial daily bot cap and its messages; preserve provider limits and text routing. Chat function deployed, site not published.
- [x] Restore interrupted audio contexts, avoid stale device-pending state blocking replay, and expose Play TTS on phone and desktop; enabling sound resumes buffered replies.
- [x] Cancellable microphone sessions release capture before final voice submission and prime hosted speech from the mic click; preserve permission and error notices.
- [x] Desktop 1919px and phone 470px: actual Bionic guest replies and non-silent Lovable audio, completed HTTP 200 voice streams, explicit replay and simulated recognized-input-to-real-reply pass; screenshots reviewed, no page errors, build OK. Native headless speech capture failed; physical microphone/service recognition and audibility still need device testing.

## November 21 video sound and HD defaults — do not publish
- [x] Sound-on autoplay and 1080p preference on opening/main/pinned/tool/book/community/popup players; preserve click-to-play cards and user controls.
- [x] Standalone footer film unmuted when visible, homepage/story embeds start when visible, Muse presenter plays audibly after existing recorded offer; decorative card film unchanged.
- [x] 12 regressions pass; opening and homepage play unmuted with advancing time on 470px phone and desktop, simulated opening block recovers via Play with sound, no page errors. Theater/tool request audible HD but fresh browser blocks playback until native Play; YouTube delivered 240p/640p despite HD request, so 1080p and physical-device audibility are not guaranteed. Screenshots reviewed, build OK; not published.

## November 21 bot voice credit priority — no publication requested
- [x] Audit shared GPT/Care Bot read-aloud and character assignments; retain Bionic GLM text and Lovable lifelike TTS.
- [x] Restrict basic voice fallback to confirmed credit exhaustion, not quota words or temporary failures; retry hosted voices on every new reply/play.
- [x] 32 voice regressions pass; real guest Time Machine reply uses Bionic GLM with completed Lovable OpenAI Fable audio streams (HTTP 200), no basic reply speech or page errors; screenshot reviewed, build OK. Physical-device listening/every bot audition and published-site rollout not verified; not published.

## November 20 22:50 opening restoration — no publication requested
- [x] Disable PIN requirement without undoing verified directory/chat fixes.
- [x] Restore original immediate Matrix/Pandora loader; remove artificial minimum hold and stop animations when removed. Preload homepage concurrently with App; visible Pandora fallback replaces the invisible wait after Skip.
- [x] Restore once-per-session homepage MTVAI music opening with branding, automatic end dismissal, Skip and View All AI Tools.
- [x] 18 regressions pass; fresh desktop/501px phone show custom loader in 0.29–0.74s and real unmuted video with advancing time/readyState 4. View All, scoped end event, blog/reload/session behavior pass; screenshots reviewed, no page errors, build OK. Cold preview homepage still takes ~21s to finish its dependency graph; no claim that total loading is instant or published speed improved. Browser restrictions can require a Play click; not published.

## November 20 22:24 three leftovers only — owner publishes
- [x] Align hero CSV, exports, metadata and total checks with 5,437 distinct listings; preserve source records and category rules.
- [x] Compact full header branding; in-flow header on embedded studio pages prevents occlusion. Full-page scroll sampling and official/feedback clickability pass at 1919px, 1707px and phone width.
- [x] Show one canonical Screenplay Writer GPT edition in My GPTs while preserving archived rooms, instructions and links; embedded selection opens its correct room.
- [x] Count/family regressions pass; preview screenshots and build health checked. Hero/footer show 5,437 and downloaded CSV has 5,437 indexed rows; no publication.

## November 20 20:03 combined 12-item repair — plan first, owner publishes
- [ ] 1: restore once-per-browser 1111 gate, persistent unlock and session backup; no automatic music opener.
- [ ] 2,6,11: widen embedded desktop studio, readable titles/composer, accessible PDF/DOCX downloads and header-safe scrolling.
- [ ] 3: free local speech and synthesized sound fallback with real audio downloads; verify provider-failure paths.
- [ ] 4,5: canonical writing aliases/shared counts and live Browse All filtering; preserve source records.
- [ ] 7: shared real review averages/counts; no fabricated votes or contradictory empty state.
- [ ] 8,9: clear featured screenplay/version grouping and scoped literal single-scene execution, preserve original instructions.
- [ ] 10,12: enforce/disclose 10 daily free runs if no limit exists; accurate provider disclosure and confirmed device-local history clearing.
- [ ] Verify all 12 at 1919px and mobile, downloads/audio/live replies and focused tests; report limitations; do not publish.

## November 20 complete correction pass — publish once
- [x] 1,18: direct desktop/phone entry; real policy overrides static sitemap shell.
- [x] 2,6,10,14: playable real primary/fallback TTS, honest audio errors, local explanation, bounded Care Bot (3.6–4.4s), live Bionic chat spacing, usable attachments and route-closing GPT menus.
- [x] 3,4,11,12,13,20: all 5,563 source records preserved; 5,437 unique listings and 329 canonical categories verified, strict filters/search/empty/free/A–Z and both duplicate fixes pass. Owner numbers 5,563/337 cannot truthfully describe distinct listings/categories.
- [x] 5,16,17: desktop/phone heading clearance, shared dialog/search controls, cleaner hero and floating lanes; no claim every scroll position exhaustively verified.
- [x] 7,8,9,19,21: 37 illustrated date-ordered posts, corrected GPT-5/related articles, rounded consistent stars, requested media fixes, real footer contact and reserved card imagery.
- [x] 15,22: desktop/mobile video navigation windowed; preview reads shared active index; card space reserved and bot-directory waits bounded. External download/player latency cannot be guaranteed.
- [x] 20 tests/86 assertions and real-catalog/blog checks pass; desktop/phone directory controls and public-page headings pass, real TTS and Bionic reply verified, latest preview build OK.
- [ ] ElevenLabs sound generation — blocked by external account: 0 credits, 10 required.
- [ ] One publication requested; awaiting publish result.

## November 20 directory integrity — preserve source records, do not publish
- [x] Use one unique directory collection for counts and category membership; exclude unrelated recommendations from category results.
- [x] Connect Browse All search, free-only filtering and full-result A–Z sorting before pagination; remove the unrelated pinned strip from this grid.
- [x] Deduplicate Similar Tools and GPT panel identities without removing distinct rooms or source tools.
- [x] Verify all 5,563 preserved records / 5,437 unique listings, every category count, 26 regressions, and desktop/phone controls, pagination, empty results, homepage totals and both duplicate fixes; not published.

## November 20 direct page entry — remove Angel gate and MTVAI opening only
- [ ] Remove the shared gate wrapper, opening dialog and gate-only code; keep all page content, media and regular music players unchanged.
- [ ] Remove automatic first-visit welcome diversion so fresh visitors reach the requested URL; retain the existing optional welcome and legal content without recording false consent.
- [ ] Test fresh desktop/phone entry, reload and navigation across the requested route families; run regressions and check preview errors. Do not publish.

## November 20 site-wide health sweep — do not publish
- [x] Reviewed preview diagnostics (build OK), zero pending Project monitoring findings, and November 13–20 analytics: 1,145 visits / 1,969 page views; 43% reported bounce rate. Page/channel breakdowns do not establish visitor journeys or causation.
- [x] Reproduced live resurrection typo search ranking an unrelated community tool first and Command R matches from its one-letter title. Corrected the shipped worker's spelling/intent matching and post-community exact-name ordering; preserved all directory rows and Enter exact-only behavior.
- [x] Reproduced phone opening frame compressed to 382×461 instead of 9:16; constrained width by available height, preserved reachable exits and explosion, and stopped clipping the shared logo attribution. Repaired only autogenerated archive-name chat greetings and stale provider labels; brains, recordings and Bionic-first routing untouched.
- [x] Desktop/phone browser checks: resurrection first, exact Time Machine opens its room, real Bionic GLM reply read back, Refresh starts a new empty same-bot thread while retaining prior history, original instructions PDF downloads. Main and pinned music both play with advancing time / readyState 4, newest pinned track and Next verified, book-section Audiobooks opens 44 recordings. Socials/services/FAQ/blog/Muse/submission and 360px theater/chat have no horizontal overflow or page errors; screenshots reviewed.
- [x] 89 focused regressions / 9,103 assertions plus four flagship-route smoke checks pass; build OK. First cold homepage check showed a temporary lazy-route wait; later fresh visits rendered successfully, no production speed improvement claimed.
- [x] Recent chat-log review: 129 successful replies, 17 browser voice errors, 10 provider errors, 10 stream errors, 3 picture errors and 1 cancellation over three days. Latest picture backups returned external 402/503; credits/provider restoration remains outside frontend repair. Physical-device audio, exhaustive catalog links, authenticated admin flows, real image generation and payment delivery not certified; no backend/resource changes or publication.

## November 20 music uploads and opening sound
- [x] Previous channel audit added three verified music Shorts to the shared lineup; November 20 catalog regressions pass with all recordings preserved.
- [x] Opening muted fallback and extra sound button removed previously; current desktop opening visibly plays with sound-on controls and real advancing time.
- [x] Completed outstanding desktop pinned newest-track playback/Next and book-section collection entry checks in the health sweep; phone opening and theater fit verified. Physical-phone audio and exhaustive recording playback remain unverified; do not publish.

## November 19 gate opening automatic close
- [x] Close on the active YouTube frame's real ended event even if its earlier playing notice was missed; subscribe on frame load and preserve one-shot Skip/end cleanup.
- [x] Nine focused regressions pass. Three random real Shorts each reported player state 0 and dismissed the opening with no page errors; phone-sized Skip check also passed. Screenshots reviewed, build OK, nothing published.

## November 19 gate opening close button and channel link
- [x] Replaced the tiny corner X with one large centered premium Skip control (56px pill, 28px X, glowing primary border) below the video; the loading fallback uses the same control.
- [x] Added a small "View the full MTV AI channel" link that opens the full MTV page (/music-stream) inside the app via a router-scoped listener, so the gate never re-asks for 1111.
- [x] 8 regressions / 1,109 assertions pass; phone 408×776 and desktop 1280×1800 checks: channel click reaches /music-stream (and lands there after the disclaimer when consent is new), Skip closes the overlay and leaves the page put; screenshots reviewed, build OK. Physical-phone sound and site-wide loading performance not certified; nothing published.

## November 19 Angel gate MTV opening
- [x] Preserved code 1111, gate design and saved recordings; opening now randomly selects a verified music Short with autoplay and an immediate X, without old narration/confetti.
- [x] Mount the site behind the opening without waiting for playback; stop on skip/end/error, fail open after 15 seconds of unavailable playback, and offer sound after muted autoplay fallback.
- [x] Eleven regressions / 1,152 assertions pass; desktop and 408×776 browser checks verify PIN rejection, different random music, real advancing footage (readyState 4), X and scoped completion-event dismissal, loaded Socials/theater underneath, no overflow/page errors; screenshots reviewed, build OK. Physical-phone sound and site-wide loading performance not certified; nothing published.

## November 19 MTVAI update and loading checks
- [x] Expanded all 656 Videos and 462 Shorts; oEmbed verified one missing music upload, Temple is Within (UlaGqwBGaMc), prepended to the shared three-player source. No removals; 1,077 music tracks and 44 audiobooks.
- [x] 21 regressions / 2,150 assertions pass: every audiobook excluded from music, original eligible entries preserved. Desktop theater selects new music; opening Audiobooks removes music iframe, Copernicus Part Two selects correct book iframe, closing removes it; screenshots reviewed.
- [ ] Final pinned/book visual playback and phone checks blocked by intermittent preview loading stalls; fresh homepage eventually rendered through welcome with no page errors, but repeated checks remained on Opening the Matrix. Playback and smooth-loading acceptance are not certified. Build OK; unpublished.

## November 17 MTVAI additions and Angel gate
- [ ] Audit current Videos and Shorts, add missing published uploads to the shared players without repeats; keep audiobooks separate and removed uploads hidden.
- [x] Superseded by Master's November 20 removal: no access-code gate or automatic opening video on any route.
- [ ] Verify main, pinned and book players on desktop/phone emulation; run focused regressions. Do not publish.

## November 15 MTVAI uploads and playback — no unrelated changes
- [x] Nov 16: audited all 648 Videos / 456 Shorts; added 15 music + 8 audiobooks; hid 10 uploads removed from YouTube (oEmbed 404); music lineup is music-only (1,071, no repeats), audiobooks only in Audiobooks (36). 28 tests pass; theater shows new lineup.
- [ ] Physical-phone playback still unverified. Do not publish.

## November 13 studio subtitle-only repair — do not publish
- [ ] Audit all 1,542 rooms and replace archive names, greetings and name-repeat subtitles with short purpose descriptions; preserve brains and unrelated surfaces.
- [ ] Verify the complete catalog boundary and visitor headers on Time Machine, Survivalist, Competitive Price Analysis, AutoBiz and Career Matchmaker; inspect screenshots and build status.

## November 11 music theater only — do not publish
- [x] Reproduced published direct-link directory shell, null route loading fallback and hidden player controls; preserve all 1,089 existing tracks and other pages.
- [x] Verified delayed-download loading, failed-download retry and same-URL recovery after the preserved Angel gate; fresh visit/reload retain all 1,089 selectable tracks, first video plays (27.85s, readyState 4), second selection works, 360px fit/screenshots reviewed. Ten catalog/playback tests pass; build OK. External YouTube getDuration error surfaced during rapid selection; physical phone and published static theater shell remain unverified. Nothing published.

## November 10 shared studio header only — do not publish
- [x] Audited all 1,542 studio subtitles into a display-only description catalog; rejected instruction-like/truncated archive text, reused existing public descriptions or name-based companions, and preserved source records/instructions. Three tests / 4,638 assertions pass
- [x] Reproduced Hildegard setup leak and two CSS-generated duplicate names before editing; verified clean subtitles and single-copy accessible headings afterward on Hildegard, Paracelsus, Alan Watts and two variants. Desktop/header and emulated 360px screenshots reviewed; no phone overflow, build OK. No physical phone test or publication; Muse, Socials, counts and brains untouched

## November 9 speed and smooth interaction check
- [x] Real homepage p75 FCP 2.486s (82 readings), LCP 2.608s (47), CLS .141 (66); other pages/INP have too few collapsed series for firm rankings. Reproduced Show More mounting 5,563 cards with a 3.344s main-thread task and 27.7s browser-check delay
- [x] Show More enables existing incremental loader starting at 24 instead of mounting all tools; removed unused per-render scan and replaced nested search deduplication with a title Set, preserving ordering and exact matching
- [x] Same browser check now mounts bounded cards (48) and completes in 3.71s under startup/third-party load, not certified instantaneous. Desktop/360px menu/search/expand/scroll checks show no overflow or page errors; five focused search/count regressions pass, build OK. Physical phone and improved post-publication field metrics unavailable; not published

## November 9 latest MTVAI uploads — no unrelated changes
- [x] Fully expanded 643 Videos and 440 Shorts, exhausted both continuations; oEmbed verified exact public titles and AIWEBTOOLS ownership for all 15 genuinely missing IDs. Excluded existing audiobook-only entries; unknown dates retained as null
- [x] Added nine music previews, five book recordings and one dated Short to the shared main, pinned and book-promo lineup in newest source order per tab; no duplicates or removals. Shared catalog 1,085 / audiobook collection 34; exact cross-tab chronology unavailable
- [x] 21 catalog regressions / 2,558 assertions pass, build OK; browser confirms new music in all three placements, main actual playback 2.48s/readyState 4, pinned video frame, book thumbnails/new embed, no runtime page errors or overflow at emulated 360px. Screenshots reviewed; physical phone and exhaustive playback unverified. Nothing published or changed outside music/catalog tests and roadmap

## November 9 pinpointed counts and Muse metadata — do not publish
- [x] Current data-driven totals already 5,563 tools, 546 featured cards and 1,542 in-site rooms; browser category sum is 1,542 including versions. Correct exact-total plus signs/stale 1000+ and label filtered assistant counts against their matching categories; preserve rounded 5,500+ and explicitly labeled shown/remaining counts
- [x] Live first-paint category and requested About sentence already corrected; align Muse first-paint title exactly with rendered AI Agents title and cover shared metadata category/title rule
- [x] Twelve focused regressions pass; live GPT categories 16 / sum 1,542 and filtered sums verified. Repaired stale 336-room offline snapshot with 1,542 verified active public records, no database/instruction writes. Actual static generator Muse title/OG/Twitter/category pass, rendered sentence and PI0DS6 verified, screenshots reviewed at desktop/360px emulation; build OK. No physical phone test or publication; existing offer/media, Socials and URLs untouched

## November 8 requested music, audiobooks and exact Socials only
- [x] All four requested music clips and eight audiobook parts already present exactly once; fresh YouTube oEmbed confirms all twelve public titles/AIWEBTOOLS ownership. Preserved 1,070 shared recordings / 29 audiobooks and newest source order, no redundant additions
- [x] Existing /socials and new footer social section carry exactly eight owner-supplied URLs including both TikTok/Instagram accounts and Truth Is Scary; no Gab, X, Lemon8 or other Facebook links
- [x] 21 catalog/social regressions (2,471 assertions) pass, build OK. Browser verifies exact eight links on desktop/360px emulation without overflow, four music clips reachable, actual Love Wins playback time 4.59s/readyState 4, all eight audiobook parts selectable; screenshots reviewed and zero page errors. Physical phone/external social sign-in availability not certified. Muse, bot instructions and project URL unchanged; not published

## November 7 administrator notifications and completion — publish requested
- [x] Shared branded Gmail notifications deployed for services/bookings, tool submissions, community apps, watchdog and link-health alerts to kgmasterbic@gmail.com, awtkgb@gmail.com and contact@ai-webtools.com. Real browser form saved/sent in 3.09s; Gmail SENT To header confirms all three; only test row removed. Individual remote inbox receipt and timed reminders not verified
- [x] Desktop/phone Socials tested; real clicks open Instagram, YouTube, TikTok and Bluesky live matching profiles. Odysee loads shell only; Gab blocks this test browser. Six real links retained, no X
- [ ] Exact Facebook MTVai Page remains blocked: no verified canonical URL in project/public evidence; need Master's exact Page URL, never guess
- [x] Homepage /gpts/studio agree on 1,542 in-site assistants including versions; 546 featured entries labeled separately, 5,563 tool total preserved. Fixed featured asset resolver, readable three-column names and community portrait fallback. Exact Enter opens Time Machine, partial searches stay typed. Separate model/token row real reply 4,346=4,343+3; shared total normalization tested
- [x] Loaded homepage, Socials, music, services and studio have no horizontal overflow at 320/360/390px. Real populated Care reply scrolls 400px without moving site; Clone below panel. Studio composer/token row fit. 25 Bun regressions and 3 Deno intake tests pass; build OK. Some existing Bun tests cannot run in Deno, Vite-dependent tests cannot run directly in Bun
- [x] Preserved every music/audiobook entry (1,070/29), Muse and instructions; 21 shared-catalog/search regressions pass. Music first frame readyState 4; autoplay paused in fresh phone browser pending gesture, full playback not certified
- [x] Publishing scheduled for https://aiwebtools.app; completion/reachability not yet verified. Tool notes some scan results stale; recommend fresh scan before broad sharing

## November 7 combined services and reliability order — do not publish
- [x] Preserved 1,070 unique shared recordings / 29 audiobooks including requested parts. Fresh channel heads match audit; no newly missing IDs verified. Reproduced rejected completed-playback signal, same check passes after fix; pinned repeated-playing reset removed and book duration timer removed/one-shot endings added
- [x] Deployed persisted credit-state eligibility; live dropdown disables all three Lovable models while Bionic remains enabled. Anonymous Pollinations returned real watermarked 512px tree; added validated private-storage backup only on 402 image exhaustion (Bionic/DeepSeek image creation unsupported/unverified)
- [x] /services combines both branches and published packages, preserves distinct $997 managed social vs $149/$299/$549 plans; header menus/footer link added; phone 360/539px no overflow
- [x] Real browser form stored and Gmail sent to both requested recipients (SENT metadata confirmed); real 15-minute Google Meet booking/invitations/reminders created and verified; test event and rows cleaned up after verification
- [ ] Deposits/paid receipts blocked: no payment processor or payment links configured; external Supabase cannot use Lovable managed payments. No fake checkout; page explicitly says no payment collected, agreement/payment link required
- [x] 22 client/media tests and 2 intake tests pass; isolated image test passes (whole run-gpt suite blocked by pre-existing missing SDK package). Preview build OK; Muse/banner/code/media and bot prompts preserved; not published
- [ ] Every physical phone/audio audition, every video end, anonymous image fallback through a real bot turn, Gmail inbox receipt/reminder timing and concurrent calendar reservations remain unverified; calendar free-busy check is not an atomic booking lock

## November 7 videos and Socials only — do not publish
- [x] Fully expanded 644 Videos and 427 Shorts; added 204 missing owner/oEmbed-verified uploads (41 recent, 163 recovered) without removing existing entries. All requested songs, live Break the Frame replacement and eight audiobook parts included; 1,070 shared tracks / 29 audiobooks. Newest source order preserved per tab; cross-tab publication times rate-limited and left unknown
- [x] Socials page and existing desktop/tablet/phone entries connected; official snapshots Instagram 466, YouTube 341, TikTok 1, Bluesky 0 ranked descending, Odysee/Gab unknown; no X/Twitter
- [ ] Facebook MTVai Page link remains blocked: no verified distinct Page URL, wrong facebook.com/mtvai excluded; owner must supply exact Page link. Listed transparently without fabricated destination/count
- [x] Main first-video and Shakespeare Part 1 playback advance with readyState 4; pinned selects new first embed; book/vertical thumbnails and /1070 verified; Socials six links correct; browser-emulated 360/390px have no horizontal overflow. 21 tests / 2,472 assertions pass; no page errors; Muse and all bot instructions unchanged; not published

## Remaining live retest fixes — do not publish
- [x] Homepage real content loads through its lazy route rather than independent deferred gates; reproduced four/three placeholders before, zero afterward with all 13 main sections present
- [x] Initial/final loader and syncing count are 5,563; homepage static generator uses authoritative total instead of slug-deduplicated listing count; no stale 4,571/4,217/5,439 totals in display sources
- [x] Real welcome speech decoded and played (6.65s, running audio context, nonzero samples, no alerts); book pages 1 and 2/643 readable, exact homepage title already correct and retained; Amazon/DOCX/Clone button destination dispatch verified without external checkout/download; desktop Care/Clone nonoverlap verified
- [x] Browser-emulated 320/360/390px homepage/music have no horizontal overflow; real Care replies then touch-event swipes advance conversation 135px while page stays fixed; raised open chat above pinned overlay and reserved phone transport space beside Care launcher
- [x] Share image hash unchanged, share title/description untouched, TikTok profile link/no embed preserved; all 866 music entries and 12 audiobooks preserved; first theater video plays with readyState 4/time 6.28s, homepage /866; 17 focused tests/910 assertions and build OK; not published

## November 5 live audit — one-pass repairs (do not publish)
- [ ] Unify catalog counts, Blog, CSV and sharing metadata against actual directory
- [ ] Reproduce and repair homepage speech or show actionable service errors
- [ ] Replace failed TikTok embed with working profile link
- [ ] Render verified book content with consistent source title
- [ ] Bound homepage loading delays without blocking first interactions
- [ ] Separate Care Bot and Clone controls; verify contained phone chat scrolling
- [ ] Unify MTVAI queues/counts and verify first-track frame/playback
- [ ] Verify homepage and music layouts at phone widths and desktop; run regressions

## Complete current MTVAI music lineups
- [x] Expanded public channel to stable end: 627 Videos and 404 Shorts; added 30 explicitly identified music uploads, all exact titles/owner confirmed by YouTube oEmbed. Remaining missing titles identify tutorials, promos, commentary or already collected audiobooks, not music; unnamed clips cannot be independently classified from titles
- [x] Shared queue leads with newest Shorts listing and newest Videos listing, then yesterday's unchanged additions; older recovered music appended. Cross-tab exact timestamps unavailable, source order preserved within each tab, no fabricated dates. All 765 original catalog lines retained verbatim
- [x] Main and pinned newest recording plays (time advancing, readyState 4), all 30 reachable via main Next; book newest recording plays, phone book/main have no horizontal overflow, screenshots reviewed. 14 tests/753 assertions pass and build OK. Existing TikTok iframe throws external 'prod' error on homepage, outside changed music players; no app error in main/pinned checks. Preview updated, not published

## MTVAI audiobook collection
- [x] Fresh public Videos/Shorts check identified 12 audiobook/read-aloud recordings, including six absent from the audiobook catalog; preserve all original portfolio entries and exact titles, no fabricated dates
- [x] Add one lazy shared searchable audiobook window from MTVAI main, pinned and book-promo areas; opening suspends competing playback and closing removes the audiobook iframe
- [x] Phone 408×832 and desktop 1280×1800 collection fit, search, Carl Sagan playback, list scroll and close verified with screenshots and zero page errors; 11 tests pass, current build OK
- [ ] Pinned/book visual entry checks remain unverified: deferred homepage sections did not mount during browser check; shared entry points are wired, main-page collection verified

## Current bot reply review
- [x] Review recent stored replies and reproduce screenplay intake repetition in a real guest chat
- [x] Add scoped screenplay/story delivery guidance and bounded exact-intake deduplication without rewriting authored instructions or changing models
- [x] Deployed existing chat function; final live guest intake has no repeated questions, supplied 3-scene/1-segment brief produces its outline, Time Machine gives exactly two sentences without a question or image request; screenshots checked, 22 focused tests and 422 original-source checks pass, build OK. Paraphrased repeats and every bot's output quality are not certified; image-failure behavior beyond this text-only turn remains unverified

## Latest MTV AI uploads and branding
- [x] Fresh browser channel check covers 180 Videos and expanded Shorts: added 30 new full-length-tab uploads, no new Shorts, preserved all previous entries; exact titles/IDs/runtimes verified, timestamps/aspects left unknown
- [x] Added shared original MTVAI.live / Presented by aiwebtools.app mark to website header/footer and main, pinned and book music areas; preserved directory identity, existing logos and footage; theater metadata and route icon updated
- [x] Five tests pass (205 assertions); all 30 reachable through theater Next among 337 unique videos; newest Event Horizon Choir footage plays with advancing time/readyState 4, normal playback zero page errors, header/footer/theater screenshots checked and 360px fit verified; title moved clear of transport controls; build OK
- [ ] Pinned/book visual playback awaits successful deferred homepage mounting in browser; those sections did not mount during this check. Shared playlist wiring is preserved. Stress navigation surfaced an external YouTube getDuration error; normal playback rerun had zero errors

## Bot commercial usability
- [x] Scope YouTube events to the commercial iframe, raise video above embedded rooms and drawers, stop audio before close, and release failed embeds after 15 seconds
- [x] Three playback regressions pass; real Time Machine footage visibly plays with close X, unrelated end messages do not dismiss it, close removes iframe and a real guest reply succeeds afterward; build OK. Original reported bot/device and embedded-room playback not directly reproduced

## Recent MTV AI uploads
- [x] November 1 07:28 UTC request: added nine missing full-length uploads and two Shorts from fresh channel listings; all eleven identities confirmed by YouTube oEmbed, shared by pinned/main/book playlists with no removals; four tests pass, all eleven reachable through theater Next, new Hey Father footage visibly renders with zero page errors and build OK
- [ ] Exact dates/runtimes and full-length aspect metadata for eleven new uploads await YouTube rate-limit/bot-challenge relief; values left explicitly unknown, never fabricated. Individual pinned/book playback remains unverified
- [x] Fresh November 1 recheck: 30 Videos + 48 Shorts cover the two-week boundary; all missing listed IDs predate October 18, so no further additions needed. Newest public Short MKrXzgLxGrY (01:26 UTC) already included; two tests pass and all 26 additions reachable among 296 unique theater entries
- [x] Verified 26 missing uploads (15 videos, 11 Shorts) in October 18–November 1 window; excluded three older uploads using metadata dates, not titles
- [x] Added shared exact titles/URLs/dates/runtime/format metadata to pinned gallery and book-promo reels; main MTV AI page reuses gallery; no existing videos removed
- [x] Two date/ID regressions pass; main MTV AI Next control reaches all 26 additions, zero runtime errors; latest build OK
- [x] Newest Short plays in the theater with real video time advancing and readyState 4; screenshot confirms footage. Rapid full-queue navigation surfaced a third-party YouTube getDuration error, not an app stack
- [ ] Book/pinned visual playback remains unverified; prior isolated book test was invalid without app contexts

## Lovable-first chat, voices and mobile readiness
- [x] Lovable-first site-paid chat deployed and live-verified on GPT-6 Luna; restored stale credit pause after successful live call; explicit models/personal keys and terminal safeguards preserved
- [x] Existing lifelike Lovable speech returns real WAV audio; phone guest chat auto-read state verified; 53 routing/voice/instruction regressions pass and saved recordings preserved
- [x] Audited 422 local instruction records against available capabilities; all 1,542 active live bots have prompts (184–793,826 characters); appended honest execution and real-world safety boundaries without changing originals
- [x] Fixed phone header/title overlap, constrained builder/tablet widths and mobile menu scrolling; phone home/directory/chat and bot drawer checked with zero page errors; current build OK
- [ ] ElevenLabs new speech awaits credits: subscription has used 40,000 of 40,000; saved recordings remain usable
- [ ] Physical phone sound quality and every bot's domain-specific real-world outcomes cannot be certified through automated checks; full-book retrieval remains unavailable for the existing guarded book bot

## Muse and game tools finish
- [x] All seven individual pages render their custom artwork; all seven names present in four search catalogs and sitemap; GearZero phone page has no horizontal overflow
- [x] Correct referral-copy failure state, preserve exact PI0DS6 code and add affiliate tracking to Muse
- [x] Keep access-code gate disabled and update its regression test
- [x] Seven gate/referral/image/promotion regressions pass; current build OK; publication requested for https://aiwebtools.app
- [ ] Automatic referral popup timing/copy flow remains unverified in the browser; accelerated test could not open it under the shared cooldown
- [ ] Confirm deployment serves the updated version; hosting completion remains unconfirmed

## Response voice reliability
- [x] Fix silent phone fallback: separately prime device speech on submit/play, prefer natural English voices, retain/chunk utterances, surface/log speaker failures; 17 speech tests pass and real guest Time Machine reply auto-read/replay verified with simulated quota failure and instrumented Samantha Enhanced, zero page errors/build OK; physical phone sound and paid voice availability remain unverified, preview only
- [x] Prevent overlapping welcome, waiting and response voices; serialize studio/device fallback and cancel stale playback
- [x] Fourteen speech regressions pass; two real guest Time Machine replies auto-read sequentially with simulated studio quota failure and instrumented device speech, mute stops playback, zero page errors/build OK; actual phone audio remains owner check, preview only

## Incomplete bot replies
- [x] Fix confirmed SpeechSynthesisUtterance errors interrupting complete replies; capability-check optional device voices and isolate speech from text delivery, with instructions/models unchanged
- [x] Twelve speech tests pass; real guest Ancient Egyptian Proverbs chat with unavailable device voice and simulated studio quota failure displayed/saved all 1,960 characters with zero page errors; build OK, preview only

## Current finish request
- [x] Refine Pandora gate: slower opening/confetti, cached Gemini elder announcement with local soft clicks/chimes (ElevenLabs exhausted); hosted clip HTTP 200, playback verified with hosted bytes routed into local browser, phone fit/reload and PIN tests pass; actual phone sound remains owner check, preview only
- [x] Remove remaining forced video quality settings without changing videos or audio controls
- [x] Verify directory task search and existing bot guidance: live directory A–Z, task shortlist, main/music video controls and 19 instruction/speech tests pass; actual phone audio and new model reply quality remain unverified
- [ ] Publication requested for aiwebtools.app; deployment completion and the updated live version await hosting confirmation

- [x] Copy existing active-bot welcome recordings to website assets: 362 byte-identical recordings verified; direct playback prefers website assets
- [x] Verify public bot portraits remain portable; keep generated private chat pictures out of public clones
- [x] Test direct recording playback with Supabase blocked; seven media tests pass; PORTABLE-MEDIA.md documents online asset pointers and remaining service dependencies

- [x] Prepare and verify all 847 high-quality compressed copies; original backups retained; live catalogs prefer smaller hosted copies
- [x] Superseded by completed website-asset migration and external originals backup; do not restore originals into Supabase
- [x] Verify preservation: 1,544 bot records, 1,542 active, 1,544 prompts unchanged; database ~43 MB; original/compacted images verified
- [x] Owner supplied post-downgrade free-plan usage screenshot showing usage within displayed quotas; not a fresh usage measurement

- [x] Move existing community bot pictures to Lovable Assets without changing their appearance (847 byte-identical copies verified)
- [x] Route both live catalogs to verified migrated pictures; bot room screenshot confirms original artwork renders, tests pass
- [x] Completed earlier: Supabase storage approximately 193 MB after public-picture migration; original backups preserved outside Supabase

- [x] Diagnose hamburger bot search failure: live catalog returns HTTP 402 hosting quota restriction
- [x] Add accurate service-unavailable message and working retry to shared header bot directory
- [x] Restore live bot search: paid upgrade restored live directory access; 1,542 active bots readable

- [x] Fix Custom GPT Maker bot: hosted `custom-` slugs now resolve server-side prompts (live-verified)
- [x] GPT Maker opens faster: survival draft artwork lazy-loads only when the picker opens
- [x] Category picker added to GPT Maker; publish-community-gpt stores the chosen subject
- [x] 25 survival draft bots published via secret-gated owner importer (verified 25 active + prompt hashes match)
- [x] Ethics review falls back to GLM when Lovable credits are out
- [x] TTS fallback: free device voice reads the remainder when the lifelike engine fails (tested)
- [x] GLM lag reviewed: streaming and thinking indicator already live; lag is provider-side, no model change
- [x] Recent bot responses reviewed in gpt_chat_logs (62 ok / 12 failures in 48h; image-credit and pre-fix errors only)

## November 5 studio/directory work order (21 items) — do not publish
- [x] 6 token total = in+out; 8 Retail header; 9 CCSBA rename+greeting; 11 placeholders; 16 popup once/session; 18 About Muse; 19 pinch zoom
- [ ] 1 seven missing GPTs — blocked: no instructions exist in project, database or uploads; need Master's originals
- [ ] 2–5, 6 (own row), 7 (taglines stored truncated), 10, 12–15, 17, 20 — open

- [x] Removed personal TikTok from Socials/footer; added Facebook AIWebTools News; audiobooks confirmed in collection
- Add Facebook AIWebTools News link to Socials

## November 20 seven-item master build — Master publishes
- [x] 1 Desktop studio wide (1,534px studio, 1,022px chat, one-line title at 1919); phone studio roomier
- [x] 2 Category search uses category AND search; "movie script" shows 1 of 1; empty state
- [x] 3 PDF/Word buttons unobscured; real PDF/DOCX downloads tested
- [ ] 4 AI sound effects — blocked: linked ElevenLabs account has 0 credits; honest local WAV fallback works, AI retried every press
- [x] 5 Every bot gets its own stable studio voice (all 11 used) + own tone; basic voice only on real credit exhaustion
- [x] 6 Seven exact links in footer + MTVai YouTube buttons
- [x] 7 "Opening the Matrix" route text removed; quick-load spinner only after 1.2s

## December 7 audiobook polish and saved requests
- [x] Group all nine multipart editions; preserve all 44 recordings, explicit ordered parts, next/previous and auto-continue controls
- [x] Implement protected saved book requests and existing Gmail owner notifications, honest separate delivery state and same-request retry
- [x] Brand the player, request emails and footer as AWT Productions / AI Web Tools LLC
- [x] 14 tests / 875 assertions; phone 443×695 and 360×640 and desktop 1919×1080 layouts; controlled completion and email-retry checks; build OK; not published
- [ ] Live save/email verification blocked: Supabase functions return HTTP 402 exceed_egress_quota; restore owner billing/limits before rechecking
- [ ] Actual listening verification blocked: YouTube bot-check screen in sandbox; ordered completion was verified with controlled player events, not real audio
