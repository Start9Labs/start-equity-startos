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
4. Open **Import** and load your Pulley export. Fill in what the export does not say, fix anything it flags, then import it.

## Using StartEquity

### Web interface

After you sign in you see the cap table, with **Stakeholders** and **Securities** beside it in the menu. The **As of** date in the header shows the table as it stood on that day. **Import** replaces the saved cap table with a new version from a Pulley export.

### Actions

- **Set Admin Password** — generates a new password for `admin` and shows it once. Running it again replaces the password, and signs out every browser signed in as `admin`.
