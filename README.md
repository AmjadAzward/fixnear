<div align="center">

![FixNear — Find and book home services nearby in Sri Lanka](assets/banner.svg)

[![Live demo](https://img.shields.io/badge/Live_demo-0F766E?style=for-the-badge&logo=vercel&logoColor=white)](https://fixnear-ecru.vercel.app)
[![Expo](https://img.shields.io/badge/Expo-57-142D4E?style=for-the-badge&logo=expo)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React_Native-0.86-0369A1?style=for-the-badge&logo=react&logoColor=white)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

[Try the demo](https://fixnear-ecru.vercel.app) · [Run locally](#run-locally) · [Project structure](#project-structure) · [Deploy](#deploy)

</div>

## Interface preview

[![FixNear sign-in screen with a tropical home illustration and account creation link](assets/interface.png)](https://fixnear-ecru.vercel.app)


## Try both sides of a booking

Create an account with a username or Sri Lankan mobile number and a password of at least 10 characters. Use **Sign in** on your next visit. The phone number is a login identifier. SMS verification, Google sign-in and password recovery are unavailable.

| Role | Getting started |
| --- | --- |
| Customer | Choose an available professional, review the price and request a time. Follow the request in **Bookings** and chat in **Messages**. |
| Provider | Open **Profile → Become a service provider**, enter a service and price, then select **Publish profile**. Review requests, update jobs and check completed job values. |

Switch roles from **Profile**. To test both sides, open a second account in a private browser window. Your own listing is hidden from your customer view. Only available providers appear in search. No listings are preloaded.

> [!NOTE]
> The service saves accounts, bookings and messages across sessions. Profiles are self-reported. Customers share their service address and notes with the selected provider. Arrange payment separately.

## Run locally

Install Node.js 24 and npm, then run these commands.

```bash
git clone https://github.com/AmjadAzward/fixnear.git
cd fixnear
npm ci
npm run web
```

Open the loopback address printed by the server. This runs the exported web app and API together. Local records live in the ignored file `.fixnear.json`. Use test details locally. Run `npm run web` again after source changes.

## Project structure

| Path | Contents |
| --- | --- |
| `api/account.mjs` | Account authentication, sessions, bookings and messages |
| `src/data/session.tsx` | Shared account state and API requests |
| `src/navigation/` | Customer and provider navigation |
| `src/screens/` | Booking, provider, chat and profile screens |
| `src/components/` and `src/theme/` | Shared interface controls and styles |

## Deploy

Run `npm run typecheck` and `npm run build`. Import the repository into Vercel and connect a private Vercel Blob store to the production environment. The API reads `BLOB_READ_WRITE_TOKEN` on the server. Keep this token out of the client bundle. The current low-volume implementation uses a single private JSON object with conditional writes. Move to transactional storage before scaling.
