Syncro is a context-aware reminder app built to be private by design. In this release (v1.0, free version), **all of your data lives on your device only**. There are no accounts, no sign-in, no cloud sync, no advertising, and no purchase processing.

## 1. Data we collect

### Data stored only on your device (never uploaded)
- **Reminders, places, time windows, templates** — stored locally in an SQLCipher-encrypted database. The encryption key is generated on-device and held in Android's hardware-backed Keystore; it never leaves the device.
- **Location data** — Syncro uses location data to detect arrival at your saved places, even when the app is closed or not in use. Arrival detection uses your device's built-in geofencing service. Your precise location is processed on-device by the operating system and Syncro; **it is never uploaded to our servers or any third party**.
- **Call signals** (date/time of call events and direction; which contact called only if you create a contact-specific trigger) are processed on-device and never uploaded. Syncro never reads your call log.
- **Contacts** — accessed only to resolve a "when [contact] calls" trigger while you are creating it; names/keys stay on-device.
- **Calendar (read-only)** — checked on-device for free/busy when a reminder has a calendar condition.
- **Usage diagnostics (optional, off by default)** — anonymous counters and timers (e.g. "a reminder fired", "geofence registration took X ms"). They contain no reminder text, no place names, no coordinates. Stored locally; you can view, export, or delete them any time in Settings.
- **Local crash traces** — the last few crash stack traces in app-private storage. They leave the device only if you explicitly share them (Settings → share diagnostics / crash traces).

### Data we do NOT collect
- No account data — this release has no sign-in or sign-up, so we never receive your email or name.
- No advertising identifier (Google Advertising ID is explicitly removed from the app).
- No analytics uploads, no ads, no trackers of any kind.
- No precise location, contacts, call contents, or reminder content on any server.

## 2. Permissions and why
| Permission | Purpose | Uploaded? |
|---|---|---|
| Location (fine, coarse, background) | Detect arrival at your saved places to fire place reminders, including when the app is closed or not in use | Never |
| Notifications | Deliver reminders | n/a |
| Phone state | Detect call moments for call-based triggers | Never |
| Contacts | Resolve "when [contact] calls" triggers; only accessed when you create such a trigger | Never |
| Calendar (read-only) | Check free/busy when a reminder has a calendar condition | Never |
| Internet | Download map tiles and place-search results from OpenStreetMap | See §3 |

## 3. Third-party services
- **OpenStreetMap** — when you create a place, the map picker requests map tiles and search results from OpenStreetMap servers. Your saved places and current location are not sent to OpenStreetMap; only the search text you type and standard HTTP request metadata are. Their privacy policy governs their processing.
- **Google Play Services (device-side)** — provides the geofencing API; processed on-device by Google as an OS service provider.
- No payment processor is active in this release: Premium is not purchasable yet ("coming soon"), so no billing, store purchase, or receipt data is processed. When Premium launches, this policy will be updated before purchases go live.

## 4. Data retention & deletion
- **Local data:** deleting the app removes all locally stored reminders, places, keys, diagnostics, and crash traces.
- **Backups:** Syncro's data is excluded from Android Auto Backup by design (encrypted databases and Keystore-wrapped keys cannot be restored safely on another device).
- **No account deletion section is applicable:** this release creates no accounts. When accounts ship, an in-app deletion flow and a web deletion page will be provided, per Google Play policy.

## 5. Children
Syncro is not directed at children under 13 and does not knowingly collect their personal data.

## 6. Changes
We will post updates to this policy at the hosted URL and update the effective date. Material changes (for example, enabling optional accounts or Premium purchases) will be disclosed in the app before they take effect.

## 7. Contact
Questions, data requests, or deletion requests: shafi.cse.buet@gmail.com
