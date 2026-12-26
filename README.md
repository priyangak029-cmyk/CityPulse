# CityPulse — Smart City Intelligence Dashboard

CityPulse is a mobile-friendly prototype for exploring urban challenges such as traffic congestion, flood risk and waste-management reports.

## Features
- Responsive dashboard for desktop and Android browsers
- Traffic, flood-risk and waste-report overview cards
- Illustrative schematic city activity map
- Community issue-report form (sample reports are added to the current page)
- English and Tamil interface labels
- Interactive rainfall-and-drainage what-if estimator (transparent rule-based demo, not AI)
- Illustrative air-quality snapshot panel
- Clear sample-data and prototype notices

## Data disclaimer
**This version uses illustrative sample data only.** It does not connect to live traffic feeds, weather services, flood sensors, municipal systems or emergency services. The overview flood score and air-quality values are fixed illustrative demo values, not live measurements. The what-if estimator uses a simple visible rule based on user-entered rainfall and drainage condition; it is not machine learning, a validated forecast, or an emergency warning. The map is schematic and must not be used for navigation. Reports are not sent to authorities.

Do not use this prototype for safety-critical decisions. A real deployment requires reliable data providers, location-specific model validation, security and privacy reviews, and coordination with relevant public authorities.

## Deploy with GitHub Pages
1. Open the repository on GitHub.
2. Go to Settings → Pages.
3. Under Build and deployment, choose Deploy from a branch.
4. Select branch main and folder /(root), then save.
5. Wait for GitHub Pages to publish the site. The URL will appear in Pages settings.

## Technology
HTML, CSS and vanilla JavaScript. No build step or API key is required for this demo.

## Roadmap
- Connect trusted, documented traffic and weather data sources
- Add verified geographic map layers
- Build and validate a location-specific flood-risk model using verified rainfall, drainage, elevation and historical flood data
- Integrate official air-quality measurements and show source timestamps
- Add secure report storage and moderation
- Improve Tamil translation and accessibility testing
