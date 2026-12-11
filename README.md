<p align="center">
  <img src="icon.svg" alt="StartEquity Logo" width="21%">
</p>

# StartEquity on StartOS

> Everything not listed in this document should behave the same as upstream
> StartEquity. If a feature, setting, or behavior is not mentioned here, the
> upstream documentation is accurate and fully applicable — see the
> Documentation section of `instructions.md` for links.

[StartEquity](https://github.com/Start9Labs/start-equity) keeps a company's capitalization table as Open Cap Format data: stakeholders, stock classes, stock plans, issuances, vesting and transfers, browsable as of any date. A cap table enters it by importing a Pulley export or an Open Cap Format package, each save is kept as a new version, and the whole ledger exports as an OCF package. This package runs the upstream image unmodified and adds the one thing the image cannot do for itself — provision the admin account.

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
| `set-admin-password` | Temporary, created by the action of the same name for its run |

The image is a Node server (`node build/index.js`, working directory `/app/server`) that serves both the API under `/_api` and the web app, as the image's `node` user. It takes its settings from the image's own environment: `PORT` defaults to 3000 and `DATA_DIR` is `/data`. The package sets no environment variables of its own.

Before the daemon starts, the `chown` oneshot runs `chown -R node:node /data` as root, so the server can write to the volume StartOS mounts there.

## Volume and Data Layout

One volume, holding everything the server keeps.

| Volume | Mount Point | Purpose             |
| ------ | ----------- | ------------------- |
| `main` | `/data`     | The SQLite database |

| Path                    | Contents                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| `/data/start-equity.db` | Users, sessions, every saved version of the cap table, and the import in progress (plus WAL/SHM) |

The database applies its own schema migrations at server start, so an image update needs no migration from the package.

## File Models

None. StartEquity is configured by its image's environment and keeps everything else in its database.

## Dependencies

None.

## Network Access and Interfaces

One interface, serving the web app and the API it calls.

| Interface | Id   | Type | Port | Description                   |
| --------- | ---- | ---- | ---- | ----------------------------- |
| Web UI    | `ui` | ui   | 3000 | The StartEquity web interface |

The port is bound on the `ui` MultiHost over HTTP with a preferred external port of 80, and is not masked.

StartEquity runs its own sign-in: an HttpOnly, `SameSite=Strict` session cookie named `start_equity_session`, marked `Secure` when the request arrived over HTTPS, and an `Origin` check on every write. Sign-in attempts are throttled per client address. Sessions last seven days.

## Installation and First-Run Flow

Install creates nothing in the database. Init raises a `critical` task for [Set Admin Password](#actions), which keeps the service from starting until it runs. Once it has, start the service, open the Web UI, and sign in as `admin`.

A fresh database has no cap table: an admin sees "No cap table yet", with an **Import from Pulley** wizard that reads a Pulley export and an **Import OCF** page that reads a zipped OCF package. The wizard saves its progress in the database, so a backup taken mid-import carries it.

## Actions

One action, and it is both the setup step and the rotation step.

### Set Admin Password

Generates a 32-character random password and applies it to the `admin` account through upstream's own CLI (`node build/admin.js admin admin`, password on stdin), run as the `node` user in a temporary subcontainer with the volume mounted.

- **What it changes:** the `admin` user in the database — created with the `admin` role if absent, its password hash replaced if present. Upstream's CLI deletes every session that user holds, so every browser signed in as `admin` is signed out.
- **Confirmation:** StartOS asks for confirmation before every run, including the first.
- **Availability:** any status. It writes the database directly, which SQLite allows beside the running server.
- **Repeat safety:** each run generates a new password and invalidates the previous one.
- **Outputs:** the username (`admin`) and the new password, shown once. Nothing displays it again.

## Tasks

One task, raised once, at install.

| Task               | Severity   | Raised when | Cleared when    |
| ------------------ | ---------- | ----------- | --------------- |
| Set Admin Password | `critical` | Install     | The action runs |

Once set, the password can only be replaced, never removed, so nothing re-raises the task: an update keeps the database, and a restore brings back the password with it.

## Health Checks

One check, on the only daemon.

| Check     | Displayed as    | Method                                           | Grace Period |
| --------- | --------------- | ------------------------------------------------ | ------------ |
| `primary` | "Web Interface" | `GET http://localhost:3000/_api/health` succeeds | 10s          |

The health endpoint answers once the server has opened its database and is listening. A failure past the grace period means the server did not start; read the service logs.

## Backups and Restore

The `main` volume is copied wholesale — `sdk.Backups.ofVolumes('main')`. StartOS stops the service while it backs up, so the SQLite database is copied at rest, with every saved version of the cap table, and every user.

A restored instance needs nothing done to it: the admin password's hash comes back with the database, so the password from before the backup still works.

## Limitations and Differences

1. **Only the `admin` account is provisioned by the package.** Upstream's CLI also creates read-only `viewer` accounts, and StartOS offers no action for them; run it in the daemon's subcontainer with `start-cli package attach`.
2. **There is no way to set a chosen password.** The action generates one; it takes no input.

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
file_models: []
startos_managed_env_vars: []
dependencies: []
interfaces:
  ui: { type: ui, port: 3000 }
actions:
  - set-admin-password
tasks:
  - { action: set-admin-password, severity: critical }
health_checks:
  - primary # displayed "Web Interface"
```
