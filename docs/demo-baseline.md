# Demo baseline

This page states what a visitor gets in the public demo. It describes the configuration in this repository, not a wishlist.

## Sign-in options

The sign-in page shows Guest, GitHub and GitLab. Choose **Guest** and then
**Enter** to try the demo without an account.

- **GitHub** sign-in in production uses `AUTH_GITHUB_CLIENT_ID` and
  `AUTH_GITHUB_CLIENT_SECRET`. The GitHub username must match a catalogue user
  entity name. The catalogue integration uses separate `CATALOG_GITHUB_APP_*`
  credentials.
- **GitLab** appears on the sign-in page, but the checked-in production config
  has no GitLab OAuth provider settings. `GITLAB_TOKEN` configures the GitLab
  integration. Sign-in requires separate GitLab OAuth configuration.

## What a guest can do

Guest signs in as `user:default/guest`. The entity is defined in `examples/users/guest.yaml` and belongs to the `readers` group in `examples/groups/readers.yaml`.

With `permission.enabled: true`, the policy in `plugins/permission-backend-module-default/src/module.ts` gives `readers` read access only. A guest can browse the catalog, read TechDocs, use search, open the API explorer, view the catalog graph and browse the showcase and software templates.

## What a guest cannot do

A guest cannot create, update or delete catalog entities, cannot run scaffolder templates, and cannot cancel scaffolder tasks. Those actions need the `developers` group in `examples/groups/developers.yaml`. The `admins` group in `examples/groups/admins.yaml` exists for administrative membership and does not on its own grant extra policy rules today.

Template cards are safe for a guest to open and read. Submitting one will be denied by the permission policy.

## Configuration behind this

- `app-config.yaml` sets the guest `userEntityRef` to `user:default/guest` for local development.
- `app-config.production.yaml` sets the same reference and adds `dangerouslyAllowOutsideDevelopment: true`, which is required for guest access outside development. Treat a public deployment as read-only for visitors on that basis.
- Local development uses an in-memory SQLite database, so catalog changes made locally do not survive a restart. That is fine for trying the portal and is not a shared demo database.

## Known limits

- Signed-in GitHub and GitLab users only get write access if their catalog user belongs to `developers`. Membership is managed in the catalog entities, not in the OAuth provider.
- The demo data under `examples/` is sample data. It proves the portal surfaces work and is not real service ownership data.

## Guest smoke check

Follow [Run the demo locally](index.md#run-the-demo-locally) to start the
stack. Before sharing a deployment, repeat the same checks against its URL
in a fresh private browser window so an existing session cannot affect the
result.

1. Select **Enter** on the **Guest** card. The portal home should open without
   an OAuth prompt.
2. In **Catalog**, open **Developer Portal Docs**. The entity page
   should show its overview and a **Docs** tab. Open the tab and check
   that the **Getting Started** page renders after the initial build.
3. On the full **Search** page (`/search`), search for `developers` under
   **Software Catalog**. Open the `developers` result and check that it
   shows the **Developers** group. Search indexes can take time to
   populate after startup.
4. Open **Self-Service** and check that the catalogue explains guest preview
   access. Go to **Showcase** and select **Preview AI Hub Service** on the
   **AI Hub Service** card. The template form should show the service details.
   Stop at the preview without submitting the form.
5. Open **Explore** and check the notice about vendor websites is visible.
   Select **Visit Kubernetes Dashboard** and check the Kubernetes web
   dashboard documentation opens in a new tab. Cards marked Internal open a
   page in this portal.

Record the environment URL, revision if known, and any failed step with
the page URL and visible error. Record a search miss separately from a
failure to open the entity or render its TechDocs page.
