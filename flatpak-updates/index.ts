import { create } from "xmlbuilder2";
import releases from "./releases.json";
import fs from "fs";
import commandLineArgs from "command-line-args";

const templateMetadata = `
<?xml version="1.0" encoding="UTF-8"?>
<component type="desktop-application">
    <metadata_license>MIT</metadata_license>
    <project_license>MPL-2.0</project_license>
    <id>app.orbit_browser.orbit</id>
    <name>Orbit</name>
    <summary>Stay focused, browse faster</summary>
    <developer id="app.orbit_browser.orbit">
       <name>SafeCircle</name>
    </developer>
    <replaces>
      <id>io.github.orbit_browser.orbit</id>
    </replaces>

    <description>
        <p>Orbit is the best way to browse the web. Beautifully designed, privacy-focused, and packed with features. We care about your experience, not your data.</p>
    </description>

    <url type="homepage">https://safecircle.tech/orbit</url>
    <url type="bugtracker">https://github.com/safecircleia/orbit/issues</url>
    <url type="help">https://safecircle.tech/contact</url>
    <url type="faq">https://safecircle.tech/orbit</url>
    <url type="donation">https://safecircle.tech/donate</url>
    <url type="contact">https://safecircle.tech/contact</url>
    <url type="vcs-browser">https://github.com/safecircleia</url>
    <url type="contribute">https://safecircle.tech/open-source</url>

    <branding>
        <color type="primary" scheme_preference="light">#d9d9d9</color>
        <color type="primary" scheme_preference="dark">#f5f5f5</color>
    </branding>

    <content_rating type="oars-1.1" />
    <launchable type="desktop-id">app.orbit_browser.orbit.desktop</launchable>

    <requires>
        <display_length compare="ge">450</display_length>
    </requires>

    <recommends>
        <internet>always</internet>
    </recommends>

    <supports>
        <control>pointing</control>
        <control>keyboard</control>
    </supports>

</component>
`;

const metadata = create(templateMetadata);

interface Releases {
  [version: string]: {
    date: string;
  };
}

function createReleasesTag(releases: Releases) {
  let releasesTag = metadata.root().ele("releases");

  for (const [version, release] of Object.entries(releases)
    .map((val) => val)
    .reverse()) {
    releasesTag = releasesTag
      .ele("release", { version, date: release.date })
      .ele("url", { type: "details" })
      .txt(`https://github.com/safecircleia/orbit/releases/tag/${version}`)
      .up()
      .up();
  }
}

function createAndPushNewRelease(version: string): Releases {
  const date = new Date();
  const dateStr = date.toISOString();

  const releasesCopy: Releases = { ...releases };
  releasesCopy[version] = { date: dateStr };

  fs.writeFileSync(
    __dirname + "/releases.json",
    JSON.stringify(releasesCopy, null, 4),
  );
  console.log(`New release ${version} added! (${__dirname}/releases.json)`);

  return releasesCopy;
}

const optionDefinitions = [{ name: "version", alias: "v", type: String }];

function main() {
  const options = commandLineArgs(optionDefinitions);
  if (!options.version) {
    console.error("version is required!");
    return;
  }

  const releases = createAndPushNewRelease(options.version);
  createReleasesTag(releases);

  const xml = metadata.end({ prettyPrint: true });

  // write to releases.xml
  fs.writeFileSync("releases.xml", xml);
}

main();
