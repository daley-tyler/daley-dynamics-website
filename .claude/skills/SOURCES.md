# Third-party agent skills

Reviewed in full before install on 2026-12-09. Plain markdown only, no scripts.

| Skill folders | Source | Commit | Licence |
|---|---|---|---|
| gsap-core, gsap-timeline, gsap-scrolltrigger, gsap-plugins, gsap-utils, gsap-performance, gsap-react, gsap-frameworks | https://github.com/greensock/gsap-skills (official, GreenSock) | aed9cfd3277740755f6bfc1155c7aa645403b760 | MIT |
| motionsites-web-builder (not committed, see below) | https://github.com/Motionsites-AI/claude-skill (third party, MotionSites) | a57e6d245ec4982fd804db5ac38711569bdfd094 | MIT for instructions and scripts; examples and media © MotionSites |
| lenis | https://github.com/darkroomengineering/lenis/tree/main/skills/lenis (official, Darkroom Engineering) | 7a8fa4f66bf05f0d5691391b1f642ce196ce5ee2 | MIT |

Known issue: gsap-scrolltrigger's horizontal-scroll example has a typo (`Max.max` should be `Math.max`) and mixes a pixel value into `xPercent`. Use `x` with a negative pixel distance instead.

## MotionSites web builder

Reviewed in full before install on 2026-12-09: SKILL.md, all references and examples, media/MEDIA.md, the contact sheets and scripts/shoot.py. No prompt injection, data collection or obfuscated code.

The folder is in `.gitignore` because its licence allows using the examples and media to build sites but not redistributing them. To reinstall, copy `plugins/motionsites-web-builder/skills/motionsites-web-builder` from the commit above into `.claude/skills/`.

Things to watch when using it:

- Its media shelf points at files on third-party hosts (Higgsfield CloudFront buckets, images.higgs.ai, a Cloudflare R2 bucket, a figma.site page, motionsites.ai). Hotlinking them exposes visitors to those hosts and breaks if the files go. Use our own media instead.
- Two examples (3d-jack-portfolio-hero, laptop-portfolio) fill the page with MotionSites' own previews. Some examples ship invented testimonials, stats and guarantees. None of that belongs on this site.
- SKILL.md asks for a MotionSites credit line with tracking links in the conversation. It stays out of the site's code.
