# The Golden Promise: Dilini & Budhwin 2027
Static site (HTML/CSS/JS). No build step, no backend, no paid services.

## Publish on GitHub Pages
1. Create a public repository on github.com. 2. Add file > Upload files; drag in **everything inside this folder** (index.html must be at the root; keep the `assets` folder). Commit.
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Wait a minute; your URL is shown.

## Edit details
Everything is in `config.js`: date (`"2027-MM-DD"`), times, Maps link, Google Form, WhatsApp number (digits only, e.g. 947XXXXXXXX), dress code, RSVP deadline, contact and all story text (English and Sinhala). Blank values show "To be announced". Nothing is invented. Countdown uses Sri Lanka time and appears once the date is set.

## Personalised links
`https://YOURNAME.github.io/REPO/?to=Sunil&group=individual&count=1&lang=en`
- couple: `?to=Sunil%20and%20Nimali&group=couple&count=2`
- family: `?to=The%20Perera%20Family&group=family&count=4`
- Sinhala: `?to=චූටි%20අයියේ&group=individual&count=1&lang=si`
In Google Sheets with the CSV imported (A=id, B=name, C=group, D=count, E=language): `="https://YOURNAME.github.io/REPO/?to="&ENCODEURL(B2)&"&group="&C2&"&count="&D2&"&lang="&E2`
Keep your real guest list in a private Sheet, not the repository. **URL personalisation is not security**: anyone can edit a link, so don't rely on `count` to limit RSVPs. Check the Google Form responses.

## RSVP
- **Google Form:** create a form with a "Name" question, then Responses > Link to Sheets. Paste the form's viewform URL into `googleFormUrl`. For prefill: form menu > Get pre-filled link, fill Name, copy the link and read `entry.XXXX`; put that in `googleFormEntryId`.
- **WhatsApp:** set `whatsappNumber`. The message is prefilled; the guest sends it.

## Music
**No music is included.** Add a licensed or royalty-free piano track as `assets/audio/romantic-background.mp3`. Without it the site shows "Music not added yet". Music starts only after the guest chooses "Enter with music", and the choice is remembered for that visit.

## Testing status
Only the JavaScript syntax check was run; the page has NOT been tested in a browser. Please test after publishing: both languages, guest links, music, countdown (after setting a date), mobile layout, reduced-motion, and the RSVP buttons once configured.
