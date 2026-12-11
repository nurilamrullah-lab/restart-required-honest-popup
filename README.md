# Restart Required to Update: The Honest One-Line Popup

[![Bounty](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![Rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/nurilamrullah-lab/restart-required-honest-popup/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![Reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/nurilamrullah-lab/restart-required-honest-popup/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

## Bounty

Entry for [Restart Required to Update: The Honest One-Line Popup](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7) on make.fun — a brutally honest one-line restart popup, at most 199 characters, judged pairwise on wit, comedic timing, and painful realism.

## Entry

> Restart required to install updates. Your 40 unsaved tabs, the report due at 9 a.m., and the client call in 12 minutes will all be exactly where you left them. Except the tab with the client's file.

198 characters, one line. The popup first reassures you that everything will be exactly where you left it — then takes away the one tab that mattered.

## How it works

`main.ts` writes the entry text to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), guarding the 1–199 character gate and the single-line rule, then reads the file back and throws if it does not match the entry exactly.

## License

MIT — see [LICENSE](LICENSE).
