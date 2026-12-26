# CityPulse — Smart City Intelligence Platform

A mobile-friendly smart-city prototype for community issue reporting and urban awareness.

## Current features
- Responsive dashboard for Android and desktop
- Traffic, flood-risk and air-quality demo indicators with clear data disclaimers
- Rainfall/drainage scenario estimator (rule-based demonstration, not a validated forecast)
- English and Tamil labels for key dashboard elements
- Community issue form with Firebase Cloud Firestore persistence when configured
- Anonymous Firebase Authentication for public demo submissions
- Local-device fallback when Firebase has not yet been configured

## Firebase setup (required for cloud reports)
1. Open the [Firebase Console](https://console.firebase.google.com/) and create/select a project.
2. Add a **Web app** to the Firebase project and copy its web configuration.
3. In this GitHub repository, open `firebase-config.js` and replace every `YOUR_...` value with the matching Firebase web app configuration value. This web config is intended to be public; never put service-account credentials or private server keys here.
4. In Firebase Console → Authentication → Sign-in method, enable **Anonymous**.
5. In Firebase Console → Firestore Database, create a database.
6. Open Firestore Rules and publish the rules from `firestore.rules` in this repository.
7. Wait for GitHub Pages to redeploy, then reload the website. The sidebar should say **Firebase connected · reports sync**.

### Firestore security
The included rules require Firebase Authentication (anonymous sign-in), validate report fields and limit public reads to the latest report collection. Anonymous authentication is suitable for a hackathon demo, not a substitute for production abuse prevention. Before public launch, add App Check, rate limiting/moderation, retention policies and a stronger user identity/reporting workflow.

## Data honesty and safety
Traffic, flood overview, map markers and air-quality values remain illustrative sample content. The rainfall estimator is a transparent arithmetic demonstration, not AI, a validated flood forecast or an emergency warning. Reports are community submissions, not official municipal tickets. Do not use this prototype for safety-critical decisions or include personal/sensitive information in reports.

Live traffic, weather, AQI and authoritative flood alerts require trusted providers, clear attribution, timestamps and location-specific validation. No such live data feed is claimed as connected in this version.

## Deployment
GitHub Pages serves the static site from the repository root. Commits to the configured Pages branch trigger deployment automatically.

## Technology
HTML, CSS, vanilla JavaScript modules, Firebase Web SDK, Firebase Authentication and Cloud Firestore.
