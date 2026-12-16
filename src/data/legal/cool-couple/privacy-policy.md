## 1. Overview

Cool Couple ("the app") is a private space for couples to chat, share
photos and voice notes, keep a shared memories album, calendar, bucket
list, letters and reminders, and work through conflicts together. The app
is developed and operated by Md Abdullahil Shafi ("I", "me"). If anything
here is unclear, or you want to exercise your rights, email me at
shafi.cse.buet@gmail.com — I read every message.

Everything the couple shares is **end-to-end encrypted**: it is scrambled
on your device with keys we never hold, and only your partner's device can
unscramble it.

## 2. Data we collect

| Data | Why | Can I read it? |
|---|---|---|
| Your email address (sign-in is email + password) | Account sign-in and pairing | Yes — required to operate accounts |
| Display name you enter | Shown to your partner | Yes |
| Ciphertext of everything you create — messages, memory titles and notes, reminder text, letters, calendar events, bucket-list items, pulse entries | Storing and syncing your content between you and your partner | **No** — AES-256-GCM envelope; keys are derived on-device (X25519 + HKDF) |
| Encrypted voice notes and photos (opaque binary) | Storage in private buckets until delivered | **No** — encrypted before upload |
| Push token per device (FCM) | Telling your device that new activity exists ("knock") | Token only — notifications carry a generic signal: no ids, no counts, no content |
| Crash reports (Firebase Crashlytics) | Fixing bugs | Technical diagnostics only (device type, OS version, crash trace) — no message content |
| Google Drive files (optional backup) | Encrypting and backing up your data to a hidden folder in your own Google Drive | No — the app requests the `drive.appdata` scope: it can only see files it created, never the rest of your Drive |

## 3. What never leaves your device

- Your encryption keys and the shared secret derived with your partner.
- Decrypted message, memory, reminder, letter or voice-note content.
- Plaintext versions of anything you create.

We technically cannot read your conversations. There is no backdoor. If
you lose both devices without re-pairing, the encrypted server copies stay
unreadable forever — including to us.

## 4. How your data is used

- To operate the app and provide its features.
- To keep your account and data secure.
- To deliver push "knocks" and crash diagnostics.

I do not sell your personal data, and I do not use it for third-party
advertising. There are **no analytics trackers** in the app — the only
telemetry is crash reporting.

## 5. Third-party services

| Provider | Role |
|---|---|
| Supabase | Authentication, ephemeral encrypted relay (database), private storage |
| Google Firebase | Crashlytics crash reports; FCM push "knocks" |
| Google Drive | Optional encrypted backup, into a hidden app-data folder on your own Drive |
| Google Play | App distribution |

No advertising networks. No analytics beyond crash reporting. Each provider
processes data under its own privacy policy.

## 6. Purchases

**There are no purchases in the current version.** Cool Couple is free.
A paid "Couple+" tier is planned; when it launches it will be billed
through Google Play, and this policy will be updated before that version
ships.

## 7. Retention & deletion

- **The server is a courier, not an archive.** Delivered content is purged
  from our servers by automated retention sweeps; your device database is
  the only archive.
- **Self-serve deletion:** Profile → Delete account permanently removes
  your messages, memories, reminders, encryption keys, push registrations
  and pairing from our servers, then deletes your authentication identity.
  Local app data (encrypted database, keys) is wiped on-device at the same
  time.
- **Web deletion:** if you can no longer open the app, use the [account
  deletion page](/apps/cool-couple/delete-account/): email
  shafi.cse.buet@gmail.com with the subject "Cool Couple data deletion".
  Because that request can come from anyone, I first send a confirmation
  code to the account's registered email — deletion happens only after
  you reply with it (and then within 7 days). If you didn't request it,
  doing nothing cancels it.
- **Partner effect:** deleting your account ends the pairing; your
  partner's own account and their authored content are not deleted.
- **Uninstall:** removing the app clears all local data inherently.

## 8. Permissions

The app requests only the permissions it needs:

| Permission | Why |
|---|---|
| Internet / network state | Syncing with your partner |
| Camera | Taking photos for stories and memories |
| Microphone | Recording voice notes |
| Notifications | Telling you about new activity and reminder alarms |
| Exact alarms / boot / vibrate | Reminder due-times that fire on time |
| Legacy storage (older Android only) | Gallery picks on Android 12 and below |

Photo and file picks on modern Android go through the system Photo Picker
— no broad media access is requested.

## 9. Children's privacy

Cool Couple is not directed at children under 13 (16 in the EEA), and I do
not knowingly collect personal information from them. The app is intended
for adults 18+.

## 10. Security

Data travels over TLS and is additionally end-to-end encrypted on top. I
take reasonable technical and organizational measures to protect your
data. No method of transmission or storage is completely secure, so I
cannot guarantee absolute security — but anything that puts your data at
risk is taken seriously and handled promptly.

## 11. Your rights

Depending on where you live, you may have the right to access, correct or
delete your personal data, or to object to or restrict its processing.
Self-serve deletion is in the app (§7); for everything else, email
shafi.cse.buet@gmail.com — I respond to every request.

## 12. Changes to this policy

I may update this policy as the app evolves. The date at the top shows
when it was last revised; material changes will be announced in-app before
taking effect, and continued use of Cool Couple after a change means you
accept the updated policy.

## 13. Contact

Questions about this policy? Email me at shafi.cse.buet@gmail.com.
