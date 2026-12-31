# The Cloud Rabbit, Reverse-Engineered: What the R1 Really Was

*Research note · 31 December 2026 · Systems Engineering*

The Rabbit R1 was sold as a new kind of computer: a small orange device powered by a “Large Action Model” that would learn to operate apps for you. Reverse engineering told a more ordinary — and more interesting — story. The R1 was mostly a thin client. The intelligence, the browser sessions, and the action execution lived in Rabbit’s cloud.

This is a synthesis of public reverse-engineering and security reporting, not a claim that I tore down a device myself. Where researchers and Rabbit disagree, I say so.

## 1. The device: an Android launcher in a box

Android Authority obtained the R1 launcher APK and ran it on ordinary Android phones, including a stock, unrooted Xiaomi 13T Pro. Setup, voice chat, Vision, Spotify and voice notes worked. Their firmware analysis found limited changes to MediaTek’s AOSP board-support package: the launcher, a themed AnySoftKeyboard fork, an OTA updater and a boot animation, with standard AOSP/MediaTek apps still present.

Rabbit disputed the “just an app” framing, saying rabbit OS and LAM ran in the cloud with bespoke AOSP and firmware. Both can be partly true: a custom shell can still be a client. The important architectural point is that core functionality did not require the orange hardware.

Security researcher David Buchanan reached a similar conclusion from the APK: rabbitOS was an app in kiosk-like mode on Android 13 AOSP, with no local AI models. He reverse-engineered the cloud API as JSON over a WebSocket and noted the hardware could, in principle, be replaced by a small Python script once the API was understood.

## 2. The cloud: minions, VNC and Playwright

The action layer is where “cloud rabbit” becomes literal. To act inside services without official APIs, Rabbit used remote browser environments — “minions.” Users logged in through the rabbithole via VNC to a machine in Rabbit’s data centre. Obscurity Labs, in a Rabbit-commissioned penetration test, replicated access to a minion and found Playwright scripts used to launch the login browser. Session cookies/tokens, not typed passwords, were collected and sent to a secrets vault; each login used a fresh minion that was terminated after use or timeout.

That design is not automatically absurd. Browser agents need somewhere to run, and isolating untrusted login browsers in disposable Kubernetes pods is a reasonable pattern. Obscurity Labs said shell access to a minion did not lead to lateral movement or other users’ data in their test. The risk is concentration: an agent that holds live session tokens for email, music, food and travel becomes a high-value confused deputy, so isolation, token scope and audit logs matter more than the demo.

## 3. Was there a Large Action Model?

This remains disputed. Developers who examined server-side code claimed interactions used hardcoded click locations and Playwright automation rather than a general action model; they also demonstrated Doom and Minecraft running in the server environment. Android Authority reported those claims and sought Rabbit comment.

Obscurity Labs adds an important boundary: the leaked minion code contained Playwright login scripts and did not expose LAM source code. So “Playwright exists” does not by itself prove “no model exists anywhere.” A plausible architecture is hybrid: an LLM interprets intent, deterministic scripts execute known flows, and a model or rules recover from UI changes. But if marketing implies a general foundation model learning any interface, while shipped behaviour depends on brittle per-service scripts, the gap is a product-truth problem, not just an engineering detail.

## 4. Security: keys, logs and trust

In June 2024 Rabbitude claimed hardcoded third-party API keys in internal code could expose R1 responses. Rabbit’s official investigation said an employee leaked internal code, keys were rotated from 25 June, secrets were moved to AWS Secrets Manager, and its logs showed abuse limited to defamatory emails; Rabbit said no customer data was exposed. It acknowledged the ElevenLabs key could access bulk pseudo-anonymised text-to-speech data and disrupt voice settings, while denying it could “brick” devices.

Separately, Buchanan’s jailbreak research and Rabbit’s July 2024 advisory concerned local logs: early devices logged text-to-speech replies and pairing data on-device, creating risk for lost or resold units. Rabbit said pairing data was no longer logged, could no longer read rabbithole data, and factory reset was added.

## 5. Lessons for agent builders

1. **Name the architecture honestly.** “LLM + browser automation + scripts” is respectable. Calling every pipeline a foundation model invites reverse engineers to grade the claim.
2. **Treat session tokens as credentials.** Scope them, vault them, expire them, and log every action taken with them.
3. **Design for UI drift.** Playwright flows break when DOMs change. Agents need verification after each action, not blind clicks.
4. **Keep secrets out of code.** Use a secrets manager, rotation and commit scanning from day one.
5. **Minimise logs.** Voice assistants collect intimate data; local transcripts and audio need retention limits and factory-reset hygiene.
6. **Hardware must earn its place.** If the cloud does the work, the device needs sensors, latency, privacy or form-factor advantages a phone cannot match.

## Conclusion

Reverse-engineered, the cloud rabbit was not magic and not nothing. It was an Android client, a WebSocket API, hosted models and speech services, disposable browser minions, Playwright, session vaulting — and a marketing story that ran ahead of the reliability of the system. That is still a useful blueprint for agents, provided we build it with honest labels and security equal to the trust users place in it.

## References

- Android Authority, “You don't need a 'very bespoke AOSP' to turn your phone into a Rabbit R1” — http://androidauthority.com/rabbit-r1-bespoke-android-3439760/?ref=upstract.com
- Android Authority, “The Rabbit R1 might be (somehow) sketchier than first thought” — https://www.androidauthority.com/rabbit-r1-lam-doom-3441324/
- David Buchanan, “Jailbreaking RabbitOS: Uncovering Secret Logs, and GPL Violations” — https://www.da.vidbuchanan.co.uk/blog/r1-jailbreak.html
- Obscurity Labs, “Rabbit R1 Penetration Test” — https://www.obscuritylabs.com/resources/blog/rabbit_pentest
- Rabbit, “Updates on investigation on r1 SaaS API keys” — https://m.rabbit.tech/security-investigation-062524
- Rabbit, “Factory reset update for r1” — https://www.rabbit.tech/security-advisory-071124
