---
title: "A CX value narrative that unlocked ~$200K and a clear plan for mobile"
short_title: "Protecht"
client: "Protecht"
industry: "SaaS"
year: 2026
last_modified_at: 2026-12-11
role: "Engagement lead, CX stream"
summary: "Discovery for a risk platform's mobile app: measured where the experience broke, tied it to revenue, and set a renovate-not-rebuild plan with CX as a funded capability."
order: 3
art: saas
pic: protecht
outcomes:
  - value: "~$200K"
    label: "incremental funding secured"
  - value: "4"
    label: "priority journeys prototyped"
  - value: "3"
    label: "recommendation pillars: refocus, renovate, future-proof"
  - value: "1"
    label: "in-house owner, so CX keeps running after we leave"
glance:
  problem: "Customers loved the platform on desktop. In the field, on mobile, most had given up."
  strategy: "A companion for the field, not a desktop mirror. Renovate the foundations, don't rebuild."
  action: "Interviews, CES, CSAT and SUPR-Q with UX heuristics, a scenario map and four prototypes."
  result: "~$200K incremental funding, and CX handed to a senior in-house owner."
share_image: /assets/img/share/case-protecht.jpg
share_alt: "Protecht case study: a CX value narrative that unlocked about $200K and a clear plan for mobile"
---
Problem
{: .cs-step #problem}

## Advocates on desktop, absent on mobile

Protecht's customers use the platform every day at their desks. The people who need mobile most, field workers logging hazards and incidents, had largely stopped opening the app.

Six one-hour interviews across five organisations told the same story. Getting in was hard, the app failed in low signal, and desktop-style forms fought the phone.

"We wanna use it. But we can't trust its function right now."
{: .pull}

We mapped the five jobs a field worker does, from the moment they hit a hazard to the final report, and traced each one down through the app and the systems behind it.

<figure class="cs-fig cs-wide">
<div class="cs-blueprint" tabindex="0" role="region" aria-label="Field reporting service blueprint. On a phone it scrolls sideways.">
<table>
<colgroup><col class="lane"><col><col><col><col><col></colgroup>
<thead><tr><th scope="col">Job to be done</th><th scope="col"><small>01</small>Gain secure and immediate system access</th><th scope="col"><small>02</small>Operate reliably in any physical environment</th><th scope="col"><small>03</small>Document critical information quickly and accurately</th><th scope="col"><small>04</small>Secure data and confirm a successful handoff</th><th scope="col"><small>05</small>Track status and action the final report</th></tr></thead>
<tbody>
<tr class="bp-user"><th scope="row">User action</th><td><ul><li>Encounter a hazard on site</li><li>Attempt a long manual login</li><li>Wait for authentication</li></ul></td><td><ul><li>Move into a 2&ndash;3 bar signal</li><li>Try to load incident forms</li><li>Wait for the app to respond</li></ul></td><td><ul><li>Navigate complex nested menus</li><li>Search for the right hazard form</li><li>Type notes on a phone keyboard</li></ul></td><td><ul><li>Attach forensic photos to the form</li><li>Tap the final save button</li><li>Wait for confirmation</li></ul></td><td><ul><li>Assume the safety team has it</li><li>Move to the next physical task</li><li>Check for updates while travelling</li></ul></td></tr>
<tr class="bp-ev"><th scope="row">Physical evidence (UI)</th><td><ul><li>A forced login loop every 30 days</li><li>A hidden single sign-on button</li><li>A mandatory desktop QR code</li></ul></td><td><ul><li>Freezing loading screens</li><li>The spinning &ldquo;wheel of death&rdquo;</li><li>No warning about the network</li></ul></td><td><ul><li>4&ndash;5 levels of nested sub-registers</li><li>Dense layouts mirrored from desktop</li><li>Tiny text that will not scale</li></ul></td><td><ul><li>A blank screen</li><li>No sign of an offline cache</li><li>No sync status</li></ul></td><td><ul><li>No incident lifecycle tracker</li><li>No mobile-friendly PDF summary</li><li>No way to edit a submitted report</li></ul></td></tr>
<tr class="bp-line"><td colspan="6"><span>Line of interaction</span></td></tr>
<tr class="bp-front"><th scope="row">Frontstage (app)</th><td><ul><li>Logs the user out after 30 days</li><li>Rejects wrong manual passwords</li><li>Blocks access without the desktop QR code</li></ul></td><td><ul><li>Tries to hold a weak signal</li><li>Fails to switch to offline mode</li><li>Crashes on heavy photo uploads</li></ul></td><td><ul><li>Breaks conditional &ldquo;if, then&rdquo; logic</li><li>Shows irrelevant modules all the time</li><li>Forces manual date and time entry</li></ul></td><td><ul><li>Sends data into a void</li><li>Loses offline data on reconnecting</li><li>Gives no visual sign of success</li></ul></td><td><ul><li>Acts purely as a data pull</li><li>Sends no proactive push alerts</li><li>Blocks record updates on the go</li></ul></td></tr>
<tr class="bp-line"><td colspan="6"><span>Line of visibility</span></td></tr>
<tr class="bp-back"><th scope="row">Backstage (system and IT)</th><td><ul><li>Detects failed manual logins</li><li>Locks the whole corporate network ID</li><li>Needs a manual IT ticket to fix</li></ul></td><td><ul><li>Hangs on unresolved API calls</li><li>Drops incomplete data transfers</li><li>Fails to sync offline lists</li></ul></td><td><ul><li>Fails to translate desktop rules</li><li>Ignores the phone&rsquo;s own metadata</li><li>Overloads mobile with web components</li></ul></td><td><ul><li>Receives online data successfully</li><li>Fails to log offline caches</li><li>Triggers hidden automated triage emails</li></ul></td><td><ul><li>Processes incidents on desktop only</li><li>Keeps safety status from reporters</li><li>Misses legal compliance windows</li></ul></td></tr>
<tr class="bp-impact"><th scope="row">Operational impact</th><td><ul><li>Daily IT support calls</li><li>Paid mobile seats left unused</li><li>Executive adoption stalled</li></ul></td><td><ul><li>Most reports pushed to desktop</li><li>Daily field reports blocked</li><li>Trust in the app eroded</li></ul></td><td><ul><li>Minutes added to every form</li><li>Older and migrant workers excluded</li><li>Data polluted by memory errors</li></ul></td><td><ul><li>Anxiety about lost data</li><li>Backup photos on the phone&rsquo;s camera</li><li>Repeated site checks</li></ul></td><td><ul><li>Weekly reports delayed</li><li>Mandatory testing windows missed</li><li>Growth of the user base capped</li></ul></td></tr>
<tr class="bp-fix"><th scope="row">The fix</th><td><ul><li>Persistent Face ID and biometric sign-in</li><li>Manual fields hidden for single sign-on</li><li>No more 30-day lockouts</li></ul></td><td><ul><li>Weak signal detected instantly</li><li>Offline mode switched on automatically</li><li>The lists people need, pre-synced</li></ul></td><td><ul><li>Minimal views for each role</li><li>Time, user and GPS filled in automatically</li><li>AI voice-to-text dictation</li></ul></td><td><ul><li>Up to 3 reports cached offline</li><li>Clear offline trust indicators</li><li>A toast when the sync succeeds</li></ul></td><td><ul><li>Localised safety push alerts</li><li>Simple &ldquo;lodged&rdquo; and &ldquo;triaged&rdquo; status</li><li>More reports from the field</li></ul></td></tr>
</tbody>
</table>
</div>
<figcaption>The field reporting blueprint. Read down a column: what the worker does, what they see, how the app and the systems behind it respond, what it costs, and the fix.</figcaption>
</figure>

Strategy
{: .cs-step #strategy}

## A field companion, not a desktop mirror

Trying to match every desktop feature was the problem. We recommended a focused companion for the moments that happen in the field, delivered exceptionally well, on foundations renovated rather than rebuilt.

<div class="roles">
<div><b>Refocus</b><span>A companion for a few high-value field tasks, not a copy of the desktop.</span></div>
<div><b>Renovate</b><span>Fix access, navigation, reliability and offline on the existing foundations.</span></div>
<div><b>Future-proof</b><span>Ready the codebase and design system for AI-accelerated delivery.</span></div>
</div>

<figure class="cs-fig cs-wide">
<div class="cs-split">
<div class="cs-panel dark"><p class="k">Keep and uplift in the app</p><h3>In the moment</h3><ul><li>Biometric and single sign-on access</li><li>Quick capture for hazards and incidents</li><li>Time, place and user filled in automatically</li><li>Automatic offline sync, with clear feedback</li><li>Push alerts for critical hazards</li></ul></div>
<div class="cs-panel"><p class="k">Hand over to desktop</p><h3>At the desk</h3><ul><li>Complex views and filtering</li><li>Long investigations</li><li>Rich text editing</li></ul></div>
<div class="cs-panel"><p class="k">Stop on mobile</p><h3>Remove the friction</h3><ul><li>Desktop QR code pairing</li><li>Manual offline switches</li><li>Forced logouts every 30 days</li><li>Deeply nested menus</li></ul></div>
</div>
<figcaption>The scope map: what the app keeps, what it hands to desktop, and what it stops doing.</figcaption>
</figure>

Action
{: .cs-step #action}

## Measure it, link it to revenue, make it real

We combined CSAT, CES and SUPR-Q with a UX and UI heuristic review to find the gaps that mattered most, and used agentic tooling to speed up synthesis and prioritisation.

Then we connected the experience to the business, in one line a board could follow.

<figure aria-label="Remove access friction, plus activate dormant seats, equals upsell and new verticals" class="flow">
<span>Remove access friction</span><i aria-hidden="true">+</i><span>Activate dormant seats</span><i aria-hidden="true">=</i><span>Upsell and new verticals</span>
</figure>

<figure class="cs-fig cs-wide">
<img class="cs-shot" src="/assets/img/case-studies/protecht/prototypes.webp" width="1800" height="913" loading="lazy" alt="Four low-fidelity mobile screens: sign in with SSO, a personalised home, quick incident capture, and an offline notice that work will sync automatically">
<figcaption>Low-fidelity prototypes of the four priority journeys: sign in, a home built for the role, capture now and complete later, and offline that just works.</figcaption>
</figure>

Five mobile design principles kept product, design and engineering pointed the same way: mobile first, built for the field, the right information now, inclusive by default, and built for tomorrow.

<figure class="cs-fig cs-wide">
<img class="cs-shot" src="/assets/img/case-studies/protecht/principles-matrix.webp" width="2000" height="1043" loading="lazy" alt="A matrix mapping the five mobile design principles to the four priority workflows, marking each as the lead or a supporting principle, with a note on how each flow applies them">
<figcaption>The principles mapped to the four priority workflows, so every screen decision could be traced back to one.</figcaption>
</figure>

Result
{: .cs-step #result}

## Funded, and owned in-house

The value narrative secured ~$200K in incremental funding and made CX a funded capability rather than a one-off project.

<div class="cs-compare">
<div><span>Funding</span><p>~$200K</p><em>incremental, through a clear CX value narrative</em></div>
<div><span>Decision</span><p>Renovate</p><em>not rebuild, with a phased roadmap</em></div>
<div><span>Ownership</span><p>In-house</p><em>handed to a senior team member</em></div>
</div>

Success measures were set up front, before any build: NPS, SUPR-Q, CES and CSAT, plus a target to halve mobile support tickets. Ownership moved to a senior team member, so the work keeps going after the engagement ends.
