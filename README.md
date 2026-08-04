# orbit-release-utils

Scripts used by [SafeCircle](https://safecircle.tech) to make the [Orbit Browser](https://safecircle.tech/orbit) release workflow a less painful process.

Forked from [zen-browser/release-utils](https://github.com/zen-browser/release-utils).

## Usage

### Generate Flatpak metainfo XML

```bash
npm install
npm run build-flatpak -- --version <version>
```

This updates `flatpak-updates/releases.json` with the new release and generates `releases.xml` for the Flatpak repository.
