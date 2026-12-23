# SASS Academy demo

Surfski coaching platform for SASS Academy, a Be Ocean Active programme. Built by Fetchwave.

| Part | Path | For |
| --- | --- | --- |
| Website | `/` | The public. Lesson requests, squads, tours, Get the app |
| Member app | `/app/` | Paddlers. Install it on a phone |
| Coach side | `/coach/` | Greg. Today, Sessions, People, Money, News |

## This is a demo

There is no server or database yet. Everything a tester does is saved in **their own browser only**, so testers do not see each other's changes. Do not enter real medical or personal details.

To see the member app and the coach side talk to each other, open both in two tabs of the same browser.

- Sign in: use a demo paddler, or join as someone new. Any six digits work as the code.
- Start again: Me, Switch demo paddler, Reset the demo. Or Coach, Settings, Reset the demo.
- Prices are demo prices, apart from the Gara paddles (R5 200, from the supplied photos).
- Indemnity wording is a draft and needs a lawyer.

## Try this in five minutes

1. Open `/app/`, tap Join and sign up for Learn to surfski.
2. In a second tab open `/coach/`, go to People, New, and offer yourself a time.
3. Back in the app, accept it.
4. Order a paddle in the Shop, then set its price under Coach, Money, Orders.
5. In the coach side write a brief, then run the session under On the water.

## Files

Plain HTML, CSS and JavaScript. No build step.

- `assets/js/core.js` demo data, squads, products, skills, prices
- `assets/js/device.js` install, notifications, offline
- `assets/shop/` product photos
- `sw.js` offline support

Run it locally: `python3 -m http.server` in this folder, then open `http://localhost:8000`.

QR code library: qrcode-generator by Kazuhiko Arase, MIT. Fonts: Fraunces and Inter, SIL Open Font License.
