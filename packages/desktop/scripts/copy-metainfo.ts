import { resolveChannel } from "./utils"

const arg = process.argv[2]
const channel = arg === "dev" || arg === "beta" || arg === "prod" ? arg : resolveChannel()

const appId = channel === "prod" ? "ai.kritiai.desktop" : `ai.kritiai.desktop.${channel}`
const productName = channel === "prod" ? "KritiAi" : `KritiAi ${channel.charAt(0).toUpperCase() + channel.slice(1)}`
const summary = `KritiAi coding agent${channel !== "prod" ? ` (${channel})` : ""}`

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<component type="desktop-application">
  <id>${appId}</id>

  <metadata_license>CC0-1.0</metadata_license>
  <project_license>MIT</project_license>

  <name>${productName}</name>
  <summary>${summary}</summary>

  <developer id="ai.kritiai">
    <name>KritiAi</name>
  </developer>

  <description>
    <p>
      KritiAi is an autonomous AI coding agent that helps you write, review, and run code with any AI model.
    </p>
  </description>

  <launchable type="desktop-id">${appId}.desktop</launchable>

  <content_rating type="oars-1.1" />

  <url type="bugtracker">https://github.com/atultiwari997721/KLRAIDETI_WAI/issues</url>
  <url type="homepage">https://github.com/atultiwari997721/KLRAIDETI_WAI</url>
  <url type="vcs-browser">https://github.com/atultiwari997721/KLRAIDETI_WAI</url>

  <screenshots>
    <screenshot type="default">
      <image>https://raw.githubusercontent.com/anomalyco/opencode/b75d4d1c5ec449585d515c756fc81f080a157a9a/packages/web/src/assets/lander/screenshot.png</image>
    </screenshot>
  </screenshots>
</component>
`

await Bun.write(`resources/${appId}.metainfo.xml`, xml)
console.log(`Generated metainfo for ${channel} at resources/${appId}.metainfo.xml`)
