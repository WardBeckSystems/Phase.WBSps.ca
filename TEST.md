# Test: Phase

The stereo phase correlation meter, −1 … +1.

## Automated

From the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca), where this repo is a submodule):

```sh
node tools/module-test.mjs Phase.WBSps.ca
```

It runs what [test/module-test.json](test/module-test.json) lists:

- links: every link in this repo's Markdown and HTML resolves, files tracked by git, `#anchors` on their headings
- browser: the XTM built and opened headless, ANALYZERS → LOUDNESS pressed: `#visualizerStage .xtm-phase-needle`; no part spilling out of a module, no script error
- api (when the Tap answers on :8467, GET only): `/api/mxl/rings` answers 200 JSON with the listed keys

Exit 0: every part passed or was skipped. A failure says why under the summary table; the screenshot is in the scratch folder.

## By hand

Start the Audio Tap (`http://localhost:8467`) and open the XTM.

1. Play the same tone on both channels: the phase reads +1. No signal: +1.
2. TONES → REF TONES, CHANNEL Ø 180°: it reads −1 and turns red below 0.
3. Play uncorrelated noise left and right: it sits near 0.
4. Change the theme: the phase meter follows (the LED row, the McCurdy window, the MXL housings).

## Links

[.github/workflows/links.yml](.github/workflows/links.yml) checks every Markdown link on each push, pull request and weekly
(two at a time; a 429 counts as fine). Outside links from here: add `--external` to the command above.
