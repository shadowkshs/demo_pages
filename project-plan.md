# Orbit listening room

## Source inventory
- 돌고 돌아, 너에게로.mp3 — supplied MP3, 4,207,179 bytes. Browser decoding confirms 180 seconds, stereo, 48 kHz decoded sample rate. RMS measured in 160 equal time windows. Musical genre, lyrics, artist and instrumentation were not established. The Korean title is preserved.
- No other material was supplied for this experience. The title suggests returning or circling toward someone. The visual interpretation uses an orbit and a record.

## Direction
Considered a cinematic story and a technical audio analyzer. Chose a single-track listening room because it keeps the supplied recording central and the title's circular motif visible. Korean interface copy is editorial. No artist, lyrics or release details are asserted.

## Asset matrix
| Role | File | Provenance and use |
| --- | --- | --- |
| Playback | assets/audio/track.mp3 | Unmodified supplied audio |
| Hero artwork | assets/images/orbit-record.svg | Locally drawn vector illustration of a grooved record and orbital line, not official cover art |
| Timeline | Inline SVG in index.html | RMS values derived from decoded audio |

## Structure and behavior
One page with a header, listening-room hero, playback controls, waveform section and footer. Navigation links jump to the room and waveform. Play starts only on request. Both seek controls synchronize with the audio. Errors are announced. The waveform remains visible without JavaScript.

## Visual system
Warm ivory typography on a deep plum gradient, coral controls and record label. The lower section uses an ivory surface and plum waveform. A two-column desktop composition stacks on narrow screens. System fonts keep the project portable. Focus is visible and reduced motion is respected.

## Acceptance
Check local paths and JavaScript, render at 375, 768 and 1440 pixels, verify keyboard focus, playback, seek, pause, end and error states, and check for overflow or failed requests. Open index.html directly or use a local static server.

