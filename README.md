<p align="center">
  <img src="icon.svg" alt="StartEquity Logo" width="21%">
</p>

# StartEquity on StartOS

> Everything not listed in this document should behave the same as upstream
> StartEquity. If a feature, setting, or behavior is not mentioned here, the
> upstream documentation is accurate and fully applicable — see the
> Documentation section of `instructions.md` for links.

[StartEquity](https://github.com/Start9Labs/start-equity) keeps a company's capitalization table as Open Cap Format data: stakeholders, stock classes, stock plans, issuances, vesting and transfers, browsable as of any date. A cap table enters it by importing an Open Cap Format package, each save is kept as a new version, and the whole ledger exports as an OCF package. This package runs the upstream image unmodified and adds what the image cannot do for itself: provision the first admin account, pass it StartOS's mail settings, an origin for password resets and acceptance requests, and an OpenID Connect provider for single sign-on.

- **Upstream repo:** <https://github.com/Start9Labs/start-equity>
- **Wrapper repo:** <https://github.com/Start9Labs/start-equity-startos>

---

## Table of Contents

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [File Models](#file-models)
- [Dependencies](#dependencies)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Actions](#actions)
- [Tasks](#tasks)
- [Health Checks](#health-checks)
- [Backups and Restore](#backups-and-restore)
- [Limitations and Differences](#limitations-and-differences)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

---

## Image and Container Runtime

One upstream image, unmodified, running its own entrypoint and command.

| Property      | Value                                                  |
| ------------- | ------------------------------------------------------ |
| Image         | `ghcr.io/start9labs/start-equity`                      |
| Architectures | x86_64, aarch64                                        |
| Entrypoint    | Upstream's, via `sdk.useEntrypoint()`; nothing changed |

| Subcontainer         | Purpose                                                       |
| -------------------- | ------------------------------------------------------------- |
| `start-equity-sub`   | The `chown` oneshot, then the `primary` daemon — attach here  |
| `set-admin-password` | Temporary, created when the action of the same name opens its form or runs |

The image is a Node server (`node build/index.js`, working directory `/app/server`) that serves both the API under `/_api` and the web app, as the image's `node` user. It takes its settings from the image's own environment: `PORT` defaults to 3000 and `DATA_DIR` is `/data`. The package sets the `SMTP_*` variables (host, port, security, username, password, from) from [Configure SMTP](#configure-smtp), and none when SMTP is disabled; `PUBLIC_ORIGIN` from [Set Primary URL](#set-primary-url); and the `OIDC_*` variables from [Configure Single Sign-On](#configure-single-sign-on), and none when it is disabled; and the `SIGNING_*` variables from [Configure Agreement Signing](#configure-agreement-signing). The daemon restarts when those environment values change. With single sign-on enabled, `NODE_EXTRA_CA_CERTS` points to the StartOS root CA written to `/app/startos-root-ca.crt` in the subcontainer; Node also keeps its public roots.

Before the daemon starts, the `chown` oneshot runs `chown -R node:node /data` as root, so the server can write to the volume StartOS mounts there.

## Volume and Data Layout

One volume, holding everything the server keeps.

| Volume | Mount Point | Purpose             |
| ------ | ----------- | ------------------- |
| `main` | `/data`     | The SQLite database |

| Path                    | Contents                                                                                              |
| ----------------------- | ----------------------------------------------------------------------------------------------------- |
| `/data/start-equity.db` | Users, sessions, invitations, every saved version of the cap table, and the change log (plus WAL/SHM) |
| `/data/documents/`      | Attached documents' files, each stored once under its MD5                                             |
| `/data/store.json`      | The package's own settings: SMTP, the primary URL, single sign-on and the signing service             |

The database applies its own schema migrations at server start, so an image update needs no migration from the package.

## File Models

`store.json` (`startos/fileModels/store.json.ts`) holds `smtp`, the SDK's SMTP selection (`smtpShape`): disabled, system with an optional custom From, or custom; `primaryUrl`, the chosen address or null; `sso`, another OpenID Connect provider or null; and `pocketId`, set instead of `sso` while single sign-on uses the Pocket ID on this server: its issuer, which init keeps at Pocket ID's primary URL, and the generated client secret. `pocketIdRegistrationKey`, generated once, proves StartEquity's ownership of its client there, and `pocketIdRequested` is a fingerprint of the last registration request raised. `signing` is the signing service used on this server (`documenso`, `docuseal` or null), and `signingElsewhere`, set instead of it, one on another server with its address and key. `signingKeys` holds a key for each service, generated once, and `signingRequested` the service last asked to accept its key. Init seeds SMTP disabled; an unreadable value reads as disabled or null. StartEquity itself keeps everything else in its database.

## Dependencies

StartOS warns when an enabled dependency is missing, incompatible, stopped, or unhealthy. These warnings do not block StartEquity from starting.

| Package     | Enabled when                     | Health check | Used for                                                                                              |
| ----------- | -------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------- |
| `pocket-id` | Single sign-on uses Pocket ID    | `primary`    | The team's sign-in. StartEquity raises Pocket ID's **Register an App** task and reads its primary URL |
| `documenso` | Agreement signing uses Documenso | `documenso`  | Holders' agreements and board consents, over its API at its bridge address                            |
| `docuseal`  | Agreement signing uses DocuSeal  | `primary`    | Holders' agreements and board consents, over its API at its bridge address                            |

## Network Access and Interfaces

One interface, serving the web app and the API it calls.

| Interface | Id   | Type | Port | Description                   |
| --------- | ---- | ---- | ---- | ----------------------------- |
| Web UI    | `ui` | ui   | 3000 | The StartEquity web interface |

The port is bound on the `ui` MultiHost over HTTP with a preferred external port of 80, and is not masked.

StartEquity runs its own sign-in: an HttpOnly, `SameSite=Strict` session cookie named `start_equity_session`, marked `Secure` when the request arrived over HTTPS, and an `Origin` check on browser writes. Password attempts are throttled per client address. Password sessions last seven days; single-sign-on sessions last one day.

## Installation and First-Run Flow

Install creates nothing in the database. Init raises a `critical` task for [Set Admin Password](#actions), which keeps the service from starting until it runs. Once it has, start the service, open the Web UI, and sign in as `admin`.

Everyone else is invited from the app's **Users** page or a stakeholder's page. With SMTP configured and an origin available, they sign in with emailed links and need no password, and can set one. Single sign-on can also create admin and viewer accounts. Admins and viewers see the whole cap table, and a holder, tied to one stakeholder, sees only their own securities and accepts them. The admin always gets the invitation link to pass on; with SMTP configured, StartEquity also emails it.

A fresh database has no cap table: an admin sees "No cap table yet", with **Create a company**, which starts an empty one, and an **Import OCF** page that reads a zipped OCF package. An OCF package lists documents but does not carry their files; **Import a folder** on the Files page restores them.

## Actions

Five actions: the admin password, which is both the setup step and the rotation step, SMTP, the primary URL, single sign-on and agreement signing.

### Set Admin Password

Generates a 32-character random password and applies it to the chosen admin through upstream's own CLI (`node build/admin.js --reset=<id>`, password on stdin), run as the `node` user in a temporary subcontainer with the volume mounted. The form lists the active admins by sign-in name (`node build/admin.js --list=admins`), starting on `admin` if it is one of them; with none, it offers `admin` alone and creates it (`--create=admin`), or restores it if the account exists but lost the role, as when a provider's groups demoted the only admin. The CLI refuses an account that is no longer an active admin, or a first admin once there is one, so a form left open can't create or promote anyone: open it again.

- **What it changes:** `admin` is created, or made an admin again, if there is no active admin. For an existing admin, the CLI replaces the password hash, removes the single sign-on link, and deletes invitations and sessions for that account. StartEquity can link it again on a later sign-in if the provider still grants access and verifies the same email.
- **Availability:** any status. It writes the database directly, which SQLite allows beside the running server.
- **Repeat safety:** each run generates a new password and invalidates that account's previous one.
- **Outputs:** the account's sign-in name and the new password, shown once. Nothing displays it again.

### Configure SMTP

The SDK's standard SMTP form: Disabled, System (StartOS's SMTP settings, with an optional custom From address), or Custom (a provider preset or any server, with TLS or STARTTLS and a port).

- **What it changes:** `smtp` in `store.json`, replaced whole, so switching away from Custom leaves no password behind. The daemon restarts with the new `SMTP_*` environment. Disabling it leaves accounts without a password unable to sign in.
- **Availability:** any status.
- **Repeat safety:** each run replaces the selection; the form opens with the current one.
- **Outputs:** none. StartEquity reports a failed send in the invitation dialog, with the link to send by hand.

### Set Primary URL

Choose the Web UI origin that email recipients and single-sign-on users can reach. StartEquity uses `PUBLIC_ORIGIN` for emailed sign-in links, password resets and acceptance requests. It still builds invitation and sign-in email change links from the address the browser used.

- **What it changes:** `primaryUrl` in `store.json`. The SDK follows the chosen hostname to its current port. With no matching address, it prefers an available HTTPS domain or `.local` address, retaining the last choice if none are offered. The effective origin also supplies the provider registration URLs and is nominated for **Open UI**. A changed origin restarts the daemon.
- **Availability:** any status.
- **Outputs:** none.

### Configure Single Sign-On

Disabled, **Pocket ID on this server**, or **Another provider**. Both need the primary URL's origin.

**Pocket ID on this server** generates the client secret and enables the `pocket-id` dependency. Init (`startos/init/pocketId.ts`) takes the issuer from Pocket ID's primary URL and raises its **Register an App** task (`important`) with client ID `startos-start-equity`, PKCE, the redirect URI at the primary URL, the back-channel logout URI at StartEquity's bridge address, StartEquity's icon as the client's logo, and the groups below. Running the task creates or updates the client. These Pocket ID groups grant staff roles:

| Pocket ID group        | Shown as              | Role   |
| ---------------------- | --------------------- | ------ |
| `start-equity--admin`  | StartEquity: Admin    | Admin  |
| `admins`, company-wide | as named in Pocket ID | Admin  |
| `start-equity--viewer` | StartEquity: Viewer   | Viewer |

Registration creates StartEquity's own groups if missing, but `admins` must exist first, or it stops and names it. StartEquity reads the groups at each sign-in.

**Another provider** is for a client registered by hand. The provider must accept the default `openid email profile groups` scopes and supply a `groups` claim for staff roles. StartEquity matches groups exactly at sign-in; a role with an empty list has no provider group grants. The provider must be able to reach the back-channel logout address to end sessions.

- **What it changes:** `sso` or `pocketId` in `store.json`, clearing the other; changed settings restart the daemon. Disabling single sign-on or changing issuer or client ID ends single-sign-on sessions. Disabling does not unlink accounts or restore their passwords.
- **Availability:** any status.
- **Repeat safety:** each run replaces the settings; the form opens with the current ones. Saving **Pocket ID on this server** again keeps the client secret and raises **Register an App** again, for a client changed or deleted in Pocket ID.
- **Outputs:** for another provider, the redirect URI (`/_api/auth/sso/callback`) and back-channel logout URI (`/_api/auth/sso/backchannel`) on the primary URL, to register with the provider.

### Configure Agreement Signing

**Not used**, **Documenso** or **DocuSeal on this server**, or **On another server**. StartEquity connects the choice itself; there is nothing to connect on its **Templates** page.

- **On this server:** enables that dependency. Init (`startos/signing.ts`) raises its **Connect an App** task with only a digest of the key StartEquity generated for it. `main` passes StartEquity the service's bridge address and the key itself. Until the task runs, the service refuses the key, and the Templates page says so. While the selected service isn't installed, its `SIGNING_ADDRESS` and `SIGNING_API_KEY` are omitted.
- **On another server:** the form takes the service, its `http://` or `https://` web address and an API key made there. It does not check that the path to that address is private, and StartEquity sends the key and the agreements over it. StartEquity must reach that address and, over HTTPS, trust its certificate with Node's public roots.
- **What it changes:** `signing` or `signingElsewhere` in `store.json`, clearing the other. The daemon restarts with the new `SIGNING_*` environment, `SIGNING_SERVICE=none` for **Not used**. StartEquity waits until all open agreements and board consents at the previous service are signed or stopped before switching. `SIGNING_OTHERS` gives the bridge address or `null` for each other local API key. A change in those addresses restarts the daemon. StartEquity pauses requests to a service with a `null` address; an admin can give up its open documents on the Templates page.
- **Availability:** any status.
- **Repeat safety:** the form opens with the current choice. Saving a service on this server again keeps its key and raises **Connect an App** again. If the service lost its data, StartEquity refuses its new records for old agreements. After reconnecting, a failure on any open document exposes **Give up open documents**, which stops tracking all open agreements and board consents and clears plan defaults.
- **Outputs:** for a service on this server, the next step.

**What StartEquity can reach:** a DocuSeal key acts as an admin of the whole installation; a Documenso key reaches the team chosen in Connect an App. A nonempty folder named “StartEquity” in either service limits which templates StartEquity offers, not what its key can reach.

The links holders sign at come from the signing service's own primary URL, and links already sent don't change with it.

## Tasks

StartEquity raises one task of its own at install. A restore or keep-data reinstall re-raises the tasks for any configured services on this server.

| Task                                      | Severity    | Raised when                                                                                                                                               | Cleared when                                                                       |
| ----------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Set Admin Password                        | `critical`  | Install                                                                                                                                                   | The action runs                                                                    |
| Register an App (on Pocket ID)            | `important` | Single sign-on uses the Pocket ID on this server and the request (secret, addresses or groups) differs from the last raised, or the action is saved again | It runs for client `startos-start-equity`, or single sign-on leaves that Pocket ID |
| Connect an App (on Documenso or DocuSeal) | `important` | **Configure Agreement Signing** is saved with that service on this server                                                                                 | It runs, or another choice is saved                                                |

Once set, the password can only be replaced, never removed, so nothing re-raises the task: an update keeps the database, and a restore brings back the password with it.

## Health Checks

One check, on the only daemon.

| Check     | Displayed as    | Method                                           | Grace Period |
| --------- | --------------- | ------------------------------------------------ | ------------ |
| `primary` | "Web Interface" | `GET http://localhost:3000/_api/health` succeeds | 10s          |

The health endpoint answers once the server has opened its database and is listening. A failure past the grace period means the server did not start; read the service logs.

## Backups and Restore

The `main` volume is copied wholesale — `sdk.Backups.ofVolumes('main')`. StartOS stops the service while it backs up, so the SQLite database is copied at rest, with every saved version of the cap table, every user, and every attached document.

The admin password's hash comes back with the database, so the password from before the backup still works. Generated keys come back with the package settings. If the restored service has a different primary origin, update the provider's registered URLs.

## Limitations and Differences

1. **Only the `admin` account is provisioned by the package.** Invite other password accounts from StartEquity.
2. **There is no way to set a chosen admin password in the action.** It generates one; the form only chooses the account.
3. **Uninstalling StartEquity removes its client from the Pocket ID on this server only if Pocket ID is running and single sign-on still uses it.** Otherwise the client stays, and a fresh install's registration is refused until it is deleted there. The groups and their members always stay.
4. **Leaving a signing service doesn't take StartEquity's key back.** Wait for StartEquity to finish open agreements and switch, or uninstall StartEquity. Then run **Disconnect an App** on DocuSeal, or delete the `startos-app:start-equity` token under the team's **API Tokens** in Documenso.

---

## Quick Reference for AI Consumers

```yaml
package_id: start-equity
image: ghcr.io/start9labs/start-equity
architectures:
  - x86_64
  - aarch64
subcontainers:
  - start-equity-sub # chown oneshot, then the primary daemon
  - set-admin-password # temporary, action only
volumes:
  main: /data
file_models:
  - store.json # smtp selection, primaryUrl, sso, pocketId and its registration, signing choice and keys
startos_managed_env_vars:
  - SMTP_HOST
  - SMTP_PORT
  - SMTP_SECURITY
  - SMTP_USERNAME
  - SMTP_PASSWORD
  - SMTP_FROM
  - PUBLIC_ORIGIN
  - OIDC_ISSUER
  - OIDC_CLIENT_ID
  - OIDC_CLIENT_SECRET
  - OIDC_TOKEN_ENDPOINT_AUTH_METHOD
  - OIDC_NAME
  - OIDC_ADMIN_GROUPS
  - OIDC_VIEWER_GROUPS
  - SIGNING_SERVICE
  - SIGNING_ADDRESS
  - SIGNING_API_KEY
  - SIGNING_OTHERS
  - NODE_EXTRA_CA_CERTS
dependencies:
  - pocket-id # optional, running while single sign-on uses it, health check primary
  - documenso # optional, running while agreement signing uses it, health check documenso
  - docuseal # optional, running while agreement signing uses it, health check primary
interfaces:
  ui: { type: ui, port: 3000 }
actions:
  - set-admin-password
  - manage-smtp
  - set-primary-url
  - manage-sso
  - manage-signing
tasks:
  - { action: set-admin-password, severity: critical }
  - { action: register-app, package: pocket-id, severity: important }
  - { action: connect-app, package: documenso or docuseal, severity: important }
health_checks:
  - primary # displayed "Web Interface"
```
