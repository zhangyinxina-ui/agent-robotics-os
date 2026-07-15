# Agent Robotics OS Website

Product website for **Agent Robotics OS** — task infrastructure that connects natural-language requests, robot skills, robot adapters, safety gates, Episode logs, replay evaluation, and acceptance evidence.

## What this site shows

- OpenClaw → DimOS MCP → Unitree task routing
- Existing G1, Go2, and Go2 EDU bridge paths
- Bounded movement, duration, action-scope, and dynamic-action safety gates
- Spatial mapping, named-location navigation, and autonomous patrol
- Episode logging, replay evaluation, and acceptance-report workflow
- Three web-optimized clips cut from a local Go2 office-inspection mission
- Chinese / English content switch and responsive layouts

The site intentionally separates current local evidence from experimental roadmap items. Go2W adapter work, broader cross-body skill portability, and the full deployment data flywheel are presented as future work rather than finished capability.

## Local development

Requires Node.js 22.13 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by the development server.

## Validation

```bash
npm test
npm run lint
```

## Media provenance

The three files under `public/media/` were derived from the local source recording `探索房间2026-05-11_103838_551.mp4`. They were split into task-intake, autonomous-patrol, and mission-receipt segments, then converted to browser-compatible H.264/AAC MP4 with web posters.

No video from the UFO reference site is shipped in this repository.

## Stack

- React 19
- Next.js-compatible app surface via vinext
- Vite / Cloudflare Worker-compatible output
- Plain CSS for layout, motion, and responsive behavior

## License

Site code and original project copy are provided for the Agent Robotics OS project. Robot video and brand materials remain owned by their respective creator.
