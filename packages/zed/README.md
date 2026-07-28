# One Dark Vivid Nights

A static dark theme with vivid One Dark Pro syntax colors on near-black Vivid Nights
surfaces. No variants, no settings, no activation code — one carefully tuned theme.

## Local installation

Because Zed creates a Windows junction to the dev-extension source, installing directly from a WSL path (`\\wsl.localhost\...`) fails on Windows. Stage the extension on a native Windows path first.

1. Build the theme from the repository root: `pnpm generate`
2. Stage the extension on a native Windows path, for example:
   ```powershell
   Copy-Item -Recurse -Force "C:\Users\Luis R. Carrillo\dev\projects\onedark-vivid-nights\packages\zed" "C:\Users\Luis R. Carrillo\dev\one-dark-vivid-nights-zed"
   ```
3. Open Zed and run `zed: install dev extension`.
4. Select the staged Windows folder:
   ```text
   C:\Users\Luis R. Carrillo\dev\one-dark-vivid-nights-zed
   ```
5. Select **One Dark Vivid Nights** from the theme selector.

To roll back, pick another theme and uninstall the dev extension.

## Provenance

One Dark Vivid Nights is an independent theme by luisr-carrillo, inspired by Atom One
Dark and Binaryify One Dark Pro. It is not published or endorsed by those projects.
See `NOTICE.md` for attribution and `LICENSE` for the MIT terms.
