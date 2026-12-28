[![Chrome Web Store workflow](https://github.com/learn2reid/copylinkaddress/actions/workflows/chrome-store.yml/badge.svg)](https://github.com/learn2reid/copylinkaddress/actions/workflows/chrome-store.yml)
[![View Copy Link on Hover in the Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-View_extension-1967D2?logo=chromewebstore&logoColor=white)](https://chromewebstore.google.com/detail/copy-link-on-hover/ocaojalgpckjihenpmhbnampccjkjaph)

### Use Chrome? Copy link address without right-clicking! Just use your standard keyboard shortcut!

If you need to copy link addresses more than once, you know how annoying it is.
You need to right-click, find the "Copy link address" menu item, and click it.

This extension makes your life easy. Just point to your link and hit your standard keyboard shortcut (Ctrl-C, or Cmd-C for Mac) and you're done!

Download it at the [Chrome Web Store](https://chromewebstore.google.com/detail/copy-link-on-hover/ocaojalgpckjihenpmhbnampccjkjaph)

To try the latest dev version of the extension,

1. Download the source (hit the 'ZIP' button you see at the top of the page) and extract to a directory
2. In Chrome, launch chrome://extensions
3. Enable Developer Mode
4. Click 'Load Unpacked Extensions' and point to the above directory.
5. Start using it!


### When the shortcut works

Hover over a link or an image or text inside it. The extension copies the full URL and shows a confirmation after the clipboard write succeeds.

Chrome handles copying as usual when text is selected or an input, textarea, editable region, or the address bar has focus. If the page cannot access the clipboard, right-click the link and choose **Copy link address**.

### Chrome Web Store releases

Publish a stable GitHub release with a tag matching the manifest version, such as
`v1.1.1` for `1.1.1`. Increase the version for each update. The workflow builds
the tagged commit, saves a downloadable ZIP in Actions, and submits it for
automatic publication after Google review. Drafts, prereleases and tag pushes
alone do not submit. Space releases out so the previous review finishes first.

Use **Actions → Chrome Web Store → Run workflow** for a package-only test.
On `master`, select **Verify Chrome Web Store access** to also check the listing
with a read-only token. Manual runs never submit an update.
Existing releases are unaffected. If configuration was missing, configure it
and rerun the failed release job. If an upload succeeded but submission failed,
check the store dashboard before retrying.

#### One-time setup for maintainers

1. Enable the [Chrome Web Store API](https://console.cloud.google.com/apis/library/chromewebstore.googleapis.com)
   in a Google Cloud project. Create a dedicated [service account](https://console.cloud.google.com/iam-admin/serviceaccounts)
   without project roles. Grant its email access in the
   [Chrome Web Store dashboard](https://chrome.google.com/webstore/devconsole)
   under Account. See [Google's service account instructions](https://developer.chrome.com/docs/webstore/service-accounts).
2. Copy the publisher ID from Publisher → Settings to the repository Actions
   variable `CWS_PUBLISHER_ID`. The extension ID is fixed in `.github/publish.sh`.
3. Create a JSON key for that service account and store its complete contents in
   the repository Actions secret `CWS_SERVICE_ACCOUNT_JSON`. Keep it outside
   the checkout and never commit it. Treat it as publisher access. Restrict
   write access to trusted maintainers and rotate the key regularly.
