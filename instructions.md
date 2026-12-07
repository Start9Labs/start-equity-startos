# StartEquity

## Documentation

- [StartEquity README](https://github.com/Start9Labs/start-equity/blob/master/README.md) — what StartEquity is and what it models

## What you get on StartOS

- A web interface for your company's cap table: holdings by stakeholder and by security, viewable as of any date.
- Your cap table stored on your server, behind StartEquity's own sign-in. Each save is kept as a new version.
- Backups of the whole database through StartOS.

## Getting set up

1. Run the **Set Admin Password** task. Copy the password it shows; it is not shown again.
2. Start the service.
3. Open the **Web UI** and sign in as `admin` with that password.
4. Open **Import** and work through its steps: add both Pulley exports, answer what the export does not say, make the corrections it asks for, then import on the Review step. Your progress is saved as you go, so you can stop and come back later.

## Using StartEquity

### Web interface

After you sign in you see the cap table: each holder's shares by class, with their fully diluted and voting percentages. **Stakeholders**, **Securities**, **Stock classes** and **Plans** are beside it in the menu. The **As of** date in the header shows everything as it stood on that day. **Import** appears in the menu until the first import is done; while one is in progress, every page says so.

### Actions

- **Set Admin Password** — generates a new password for `admin` and shows it once. Running it again replaces the password, and signs out every browser signed in as `admin`.
