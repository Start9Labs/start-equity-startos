# StartEquity

## Documentation

- [StartEquity README](https://github.com/Start9Labs/start-equity/blob/master/README.md) — what StartEquity is and what it models

## What you get on StartOS

- A web interface for your company's cap table: holdings by stakeholder and by security, viewable as of any date.
- Your cap table stored on your server, behind StartEquity's own sign-in. Each save is kept as a new version.
- Accounts for your team and your stakeholders: a stakeholder sees only their own equity.
- Backups of the whole database through StartOS.

## Getting set up

1. Run the **Set Admin Password** task. Copy the password it shows; it is not shown again.
2. Start the service.
3. Open the **Web UI** and sign in as `admin` with that password.
4. If your company has no cap table yet, choose **Create a company** and enter its details. To bring in one you already have, open **Import OCF** and add a zipped Open Cap Format package, such as another install's export.
5. If that package came from another install with files attached, choose **Download all** on that install's **Files** page, unzip it, and pick the folder under **Files → Import a folder** here.

## Using StartEquity

### Web interface

After you sign in you see the cap table: each holder's shares by class, with their fully diluted and voting percentages. **Stakeholders** and **Securities** are beside it in the menu, and the other pages are in groups there: **Company** (details, stock classes, plans, vesting schedules and valuations), **Transactions** (drafts, exercises and pro formas), **Documents** (files and templates) and **Admin** (users and activity). A group with only one page for you shows as that page. Every list can be sorted by any column, and the main lists have a search box. The **As of** date in the header shows everything as it stood on that day. **Export** on the cap table page downloads the cap table as of any date, as an Excel workbook or CSV files with the tabs you choose, or all of its records as an Open Cap Format package. Invite people to your company from **Users**, or a stakeholder from their own page: an admin manages everything, a viewer reads the whole cap table, and a holder signs in with their email to see only their own securities and vesting. To see StartEquity as a holder does, open their stakeholder page and choose **View as holder**; nothing can be changed until you choose **Stop viewing**. An admin or viewer who also holds equity can be linked to their stakeholder in the same invitation. Each invitation gives you a link that works once, for two weeks; StartEquity also emails it when SMTP is configured. With SMTP, the person you invite needs no password: they sign in with links emailed to them, or set a password if they prefer one. Admins draft new securities under **Drafts**, from stock and equity awards to SAFEs, convertible notes and warrants, and issue them when ready. If vesting began before the issue date, set **Vesting start** on the draft. A holder requests the exercise of their vested options from the option's page, or of unvested ones when the grant is early exercisable, and admins approve or reject each request under **Exercises**. **Terminate** on a stakeholder's page stops their vesting, cancels the unvested portion of outstanding awards and adjusts exercise deadlines where applicable. Its preview shows the repurchase rights the termination opens over the stock they keep, priced and dated. If it was the wrong person or date, **Reverse** beside the termination on that page takes it back, with the awards it cancelled. **Securities** flags options past their last day to exercise and the open repurchase rights, for an admin to record. An ISO grant's page shows which of its shares are ISOs and which NSOs under the $100,000 limit. Under **Pro formas**, admins model a priced round, with its price, SAFE and note conversions and option pool, close it onto the cap table once the documents are signed, and add later closings to the same round. Attach the round's closing documents on its page; its investors see them on the securities they bought in it. A holder accepts each security of theirs from its page. On that page an admin's **Record** menu records an acceptance made outside StartEquity, such as a signed grant agreement, a transfer, repurchase, cancellation, conversion or vesting event, each on the date it happened, or retracts a security nobody has accepted yet; **Reverse** in its history takes back a cancellation or repurchase, and **Modify** corrects or amends how it was issued, giving a reason and, for an amendment, the date it took effect. Modify also changes an option's exercise windows; extending an ISO's windows records when its ISO treatment ends, and an in-the-money extension is limited to the option's original term. Issuing or changing an ISO checks its price against the latest valuation and the rules for holders of more than 10% of the voting power; a stakeholder's page records ownership through family or entities. Each class's and plan's menu records splits and changes to authorized shares, conversion ratios and reserves, with the documents that approved them; the class's or plan's page lists those changes in its **History**, where documents can be attached later too. A plan's menu also sets its option terms, an exercise window for each kind of termination and an option term, which new option grants start from; and its repurchase terms, which can differ by kind of termination, such as for cause. A certificate can set its own repurchase terms. To change the company's total authorized shares, go to **Stock classes → All classes**. Add and edit stakeholders, classes, plans and valuations from their pages, and the company's details under **Company → Details**. Each class's page shows all of its terms, including whether it participates. Attach a class's charter, a plan's plan document or a valuation's report, such as a 409A, when you add it or later on its page. Vesting schedules are built from parts, such as a portion after a cliff and the rest in monthly installments; once a security uses a schedule, only its name can change, and **Modify** moves a security to another schedule. A schedule nothing uses can be deleted. Each security lists its changes, and **Activity** shows every change people make. Attach documents, such as grant agreements and certificates, from a security's or stakeholder's page, and paperwork for a single exercise, repurchase or transfer from its row in the security's history. Or bring in a whole folder from **Files**, which also downloads every file at once and marks any that this server doesn't have. **Import OCF** appears in the menu until your company has a cap table.

With email set up, choose **Sign in with email** on the sign-in page to get a link that works once, for 15 minutes. If you sign in with a password, change your password and sign-in email from the account button in the header, and reset a forgotten password from the sign-in page. If you have no password, set one from the account button first to change your email. An admin or viewer linked to their stakeholder, when invited or later from **Users**, gets **My equity** in their menu. With email set up, a stakeholder with an account is asked by email to accept each new security, and **Ask to accept** on a security reminds them; **My equity** counts securities to accept and amendments ready for your signature. Open your stakeholder page for the links to those amendments.

### Actions

- **Set Admin Password** — generates a new password for the admin you choose and shows it once. It replaces that account's password, unlinks single sign-on, and signs it out of every browser. To prevent future sign-ins through the provider, revoke access there as well.
- **Configure SMTP** — lets StartEquity email sign-in links, invitations, password resets, requests to accept a security and board consents to sign, using your server's SMTP settings or your own. Leave it disabled to send invitation links yourself.
- **Set Primary URL** — choose the HTTPS address people use for single sign-on, emailed sign-in links, password resets and requests to accept a security.
- **Configure Single Sign-On** — let your team sign in through Pocket ID or another OpenID Connect provider. People who are not linked to the provider keep signing in by email or password. Set the Primary URL to a Web UI address your team can reach first.
- **Configure Agreement Signing** — have holders sign agreements through Documenso or DocuSeal, on this server or another.

To have holders sign agreements:

1. Install Documenso or DocuSeal on this server, create your account there, and choose a Primary URL for it that your holders can reach. That is where they sign.
2. Run **Configure Agreement Signing** on StartEquity and choose it.
3. Run the **Connect an App** task that appears on that service's page. There is nothing to copy.
4. In StartEquity, open **Documents → Templates**. The page explains how to make a template in the service, links to free forms you can start from, and checks yours. To offer only some of the service's templates, put them in a folder there named **StartEquity**. In Documenso you can also give StartEquity a team of its own: pick it when you run **Connect an App**, and StartEquity can't reach any other team's documents.
5. Choose an agreement when you draft a security, or set a plan's default from its menu under **Plans**. After you issue, the security's page has the signing links to pass on. Once everyone has signed, StartEquity records the acceptance and attaches the signed PDF.
6. If you later change a signed security, the change takes effect at once and its page shows what no longer matches the signed agreement. To have the change signed, send an amendment from **Modify** or from the security's page. Make its template in the service with a text field named **Changes**, which StartEquity fills in with each old and new value.

To have your board, or a committee it appointed, approve grants, make a consent template in the same service. Give it a signer for everyone who must approve, each with a required signature, and a full-page text field named **Grants**. If more than one group approves grants, make a template for each. Then select drafts under **Transactions → Drafts** and choose **Get board approval**, where you pick the template and enter an email address for any signer who has none in it. Once everyone has signed, issue the drafts. You can also record an approval given elsewhere, with or without a signing service.

If the service runs on another server, choose **On another server** in step 2 and enter its address and an API key made there: in Documenso, under **Team Settings → API Tokens**; in DocuSeal, under **Settings → API**. StartEquity sends that key and your agreements to the address you enter, so make sure the connection to it is private: use HTTPS, or a network only you control, such as a VPN or tunnel. Then go on to step 4.

You can change services at any time: StartEquity switches once all open agreements and board consents at the old service are signed or stopped. Until then, keep the old service installed and the signing links you've sent reachable. If the old service is gone for good, use **Disconnect** or **Give up open documents**, whichever appears on the **Templates** page, to stop following its open documents.

If you reinstalled the same service on this server without its data, save **Configure Agreement Signing** again and run the new **Connect an App** task. If StartEquity reports a failure on an open document from the old installation after reconnecting, choose **Give up open documents** on the **Templates** page. This stops StartEquity from following all open agreements and board consents and clears plan defaults. Then choose templates from the new installation.

With **Pocket ID on this server**:

1. In Pocket ID, under **Groups**, create the company-wide group with the name **admins** and display name **Admins**, if you have none.
2. Run **Configure Single Sign-On** and choose **Pocket ID on this server**. Then run the **Register an App** task on Pocket ID's page; everything in it is filled in.
3. In Pocket ID, put people in groups: **Admins** or **StartEquity: Admin** for admins, **StartEquity: Viewer** for viewers.
4. Open StartEquity at the Primary URL to sign in. If that address changes, run the new **Register an App** task. If StartEquity's client is changed or deleted in Pocket ID, save **Pocket ID on this server** again to bring the task back.

With **Another provider**:

1. In your provider, register that address plus `/_api/auth/sso/callback` as the redirect URI and plus `/_api/auth/sso/backchannel` as the back-channel logout URI.
2. Run **Configure Single Sign-On** with the provider's issuer URL and the registered client ID and secret. Name the groups that should sign in as admins or viewers. Leave a list empty to grant none of that role through groups.
3. Open StartEquity at the Primary URL to sign in through the provider. If that address changes, update the URIs at the provider.

With either provider, a holder whose account is linked to a stakeholder in the current cap table can sign in without a staff group. Signing in with a provider can link an existing account when the provider verifies the same email address.

If the provider gives a different or unverified email, open StartEquity at the Primary URL and sign in with your existing account. Open your account from the header. If you don’t have a password, choose **Email me a link to set a password** first. Then enter your current StartEquity password and choose **Connect** for your provider.

Before turning off SMTP, ask anyone who signs in only by email to set a password. If email stops working, an admin can give them a link to set one from **Users**.

Before disabling single sign-on, use **Users** to unlink accounts that need to return to passwords. Linked accounts do not get their old passwords back.
