# Optional project assistant

The site ships with a text project guide. It uses prepared answers drawn from the public service catalogue and lets the visitor choose whether to continue to the enquiry form. It runs locally and uses no account, microphone or external service. Read-aloud is available where the browser exposes a local English voice and starts only when the visitor chooses it.

## Private ElevenLabs preview

An agent would be useful for visitors who can describe a problem in their own words but need help connecting it to a capability. I would test that in a private preview before exposing it to visitors.

The proposed knowledge base is the public Capabilities and About text plus the public process and enquiry instructions. The demos can be described as fictional demonstrations. The agent should use the knowledge base to explain what Daley Dynamics does, ask one short question when context is missing and link to `/start-a-project/` when the visitor is ready. Questions about customer names, client relationships, rates, guarantees, certifications and project outcomes should be referred to Tyler. The agent should never take enquiry details, access third-party tools or contact anyone.

The preview would sit behind authentication and enforce a short session limit and a rate limit on token issuance. The Node server would hold the API key and issue short-lived authenticated URLs for text sessions or conversation tokens for WebRTC voice sessions. The site would keep the text project guide available independently of the provider. Voice would be a separate choice after a clear explanation of audio handling and retention, with visible listening and stop controls. Recording and transcript retention should be reviewed in the agent settings before testing. [ElevenLabs authentication](https://elevenlabs.io/docs/eleven-agents/customization/authentication) · [JavaScript SDK](https://elevenlabs.io/docs/eleven-agents/libraries/java-script) · [Privacy settings](https://elevenlabs.io/docs/eleven-agents/customization/privacy)

Before enabling any private sessions, approve the knowledge base, provider data settings and usage cap. Check that text mode leaves the microphone untouched and that voice stops immediately when the visitor ends the session. Test supported questions, unverified claims, off-topic requests and the enquiry handoff. There is currently no live or billable ElevenLabs agent associated with the site.
