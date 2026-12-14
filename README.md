<div align="center">

![FixNear — Find and book home services nearby in Sri Lanka](assets/banner.svg)

[![Live demo](https://img.shields.io/badge/Live_demo-0F766E?style=for-the-badge&logo=vercel&logoColor=white)](https://fixnear-ecru.vercel.app)
[![Expo](https://img.shields.io/badge/Expo-57-142D4E?style=for-the-badge&logo=expo)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React_Native-0.86-0369A1?style=for-the-badge&logo=react&logoColor=white)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

[Try the demo](https://fixnear-ecru.vercel.app) · [Run locally](#run-locally) · [Project structure](#project-structure) · [Deploy](#deploy)

</div>

## Try both sides of a booking

FixNear is a home services prototype for Sri Lanka. Customers can compare nearby professionals and walk through a booking. Providers can review requests, check upcoming jobs and see monthly earnings in LKR.

Select **Skip** on the welcome screen, then choose a path.

| Role | How to start | What to explore |
| --- | --- | --- |
| Customer | Select **Continue with Google**, then **Confirm selected location**. | Browse services in Colombo, open a provider profile and follow the booking steps. |
| Provider | Select **I’m a service professional**, then **Submit for review**. | Toggle availability, review requests and check the earnings dashboard. |

Use **Profile → Log out** to reset the demo and switch roles.

> [!NOTE]
> The demo uses sample data. Sign-in, location selection and registration are simulated. No account is required. Bookings and messages stay in the demo, and changes reset on logout or reload.

## Run locally

Install Node.js 24 and npm, then run these commands.

```bash
git clone https://github.com/AmjadAzward/fixnear.git
cd fixnear
npm ci
npm run web
```

Open the local URL printed by Expo. For Android or iOS, run `npm start` and follow the device prompts.

## Project structure

| Path | Contents |
| --- | --- |
| `App.tsx` and `src/navigation/` | App entry, shared navigation stack and role-specific tabs |
| `src/screens/customer/` | Onboarding, search, provider profiles and booking screens |
| `src/screens/provider/` | Registration, dashboard, requests, jobs and earnings |
| `src/components/` and `src/theme/` | Shared controls, colors, spacing and typography |
| `src/data/mockData.ts` | Sample categories, professionals, bookings and requests |

## Deploy

Run `npm run typecheck` to check the TypeScript source and `npm run build` to export the web app. Import the repository into Vercel. The included `vercel.json` sets the build command and publishes the generated `dist/` directory.
