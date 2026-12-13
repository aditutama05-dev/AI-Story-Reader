# Novelith AI — Product Scope

## Product purpose

Novelith AI is a personal web reader for novels, light novels, web novels, and story chapters. A user provides a chapter URL or uploads a supported document, the service extracts the readable text, produces a faithful Indonesian narration, converts that narration to downloadable MP3 audio, and lets the user listen in the browser.

The primary workflow is deliberately small:

1. **Provide a source** — paste a chapter URL or upload EPUB, text-based PDF, TXT, Markdown, HTML, or DOCX.
2. **Review the source** — inspect and correct extracted text before narration.
3. **Generate narration** — create a natural, complete Indonesian retelling that preserves event order, character names, dialogue meaning, important details, and continuity.
4. **Listen and download** — generate MP3, play/pause/seek, and download the audio.

## Product priorities

- Reliable URL and document ingestion.
- Accurate, complete narration rather than short summaries.
- Long-chapter processing with continuity between chunks.
- Stable Indonesian neural TTS and MP3 generation.
- A clear mobile-first reading and audio experience.
- Persistent source, narration, and audio records where storage is available.
- Honest progress, errors, file-size limits, and provider availability.

## Explicitly secondary

The following are not part of the primary user journey and should not dominate the interface: elaborate dashboards, statistics, complex collection taxonomies, comic/OCR tooling, continuity administration, accessibility preference panels, and decorative navigation. Existing library and backup data must remain compatible and must not be deleted. Secondary capabilities can remain available in a compact library or advanced area without blocking the main workflow.

## Non-negotiable engineering rules

- Preserve the existing repository, primary stack, backend API contracts, and user data.
- Keep IndexedDB data and legacy migration paths intact.
- Never expose provider secrets in frontend source, logs, or committed files.
- Never bypass authentication, paywalls, CAPTCHA, or access controls on source websites.
- Treat extraction, narration, and OCR outputs as reviewable content; never claim perfect fidelity.
- Handle Vercel request-size ceilings explicitly. Large source and audio files need a direct-to-object-storage or alternate hosting design before claiming large-file support.
- Chunk long audio into bounded segments and provide reliable playback/download behavior; do not silently truncate.
- Keep provider-backed workflows clearly marked unavailable when credentials are absent.
- Test on Android browsers, including audio playback, download behavior, and TalkBack, before claiming device-level readiness.

## Acceptance criteria

A normal user can paste a supported chapter URL or upload a supported document, review extracted text, generate a full narration, listen to it, and download a complete MP3. Errors explain what failed and what input limit applies. Refreshing the website does not silently erase saved chapter and narration data. Existing IndexedDB records and JSON backups remain readable.
