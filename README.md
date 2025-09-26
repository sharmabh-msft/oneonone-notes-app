# 1:1 Notes App (Starter)

A Microsoft 365–integrated web app for recording, tracking, and summarizing 1:1 meetings.

**Surfaces**: Teams personal app, Teams meeting side panel, and standalone web app.

**Integrations**: Microsoft Graph (Calendar, Users, SharePoint, Planner/To Do) and Copilot (plugin actions via OpenAPI).

## Quick Start

1. **Clone & install**
   ```bash
   cd oneonone-notes-app
   (cd frontend && npm install)
   (cd backend && npm install)
   ```
2. **Configure Azure AD (Entra ID)**
   - Create an app registration and note: **Client ID**, **Tenant ID**, **Client Secret** (for OBO).
   - Add delegated Graph permissions: `User.Read`, `Calendars.Read`, `Sites.ReadWrite.All`, `Tasks.ReadWrite`, `offline_access`.
   - Expose a Web API scope (api://YOUR-AZURE-APP-ID/.default) and configure **redirect URIs** for Teams/web.
3. **Set environment**
   - Copy `.env.example` to `.env` in **/backend** and **/frontend**, update values.
4. **Provision SharePoint lists** (notes & action items)
   - Update tenant/site in `scripts/provision-sp-site.ps1` and run it.
5. **Run locally**
   ```bash
   (cd backend && npm run dev)
   (cd frontend && npm run dev)
   ```
6. **Teams app**
   - Update IDs/URLs in `manifest/teams-app.json`, zip the manifest folder (json + icons) and upload via Teams admin center.

## Notes
- This starter uses **On-Behalf-Of (OBO)** in the backend to call Graph with a user token acquired in the frontend via MSAL.
- For production, apply least-privilege scopes, configure sensitivity labels, and enforce conditional access.
