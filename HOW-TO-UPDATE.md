# Running One More Kit

Everything happens in your browser. Nothing to install.

## Adding photos: two ways
**Easiest:** fill the folders in `photos` (see `photos/READ-ME-FIRST.txt`), zip the `photos` folder, and send it to Claude.

**By yourself, once the site is online:** on github.com open the right folder inside `photos`, choose **Add file > Upload files**, drag your shirt folder in, and press **Commit changes**. The site resizes, sorts and shows it by itself in a few minutes. Zipped bags disappear as real shirts arrive.

Privacy: the website's copies have location data removed, but originals uploaded to a public GitHub repository keep it. Sending the zip to Claude avoids that.

## Putting the site online (once)
1. On github.com create a new repository (public on the free plan).
2. Choose **uploading an existing file** and drag in everything from inside this folder, including the `.github` folder. Press **Commit changes**.
3. Open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab, choose **Website**, press **Run workflow**. Your address appears when it turns green.

If `.github` is hidden on your computer or did not upload: **Add file > Create new file**, name it `.github/workflows/site.yml`, and paste in the contents of `site-workflow-copy.txt`.

## Premier League data
- Table, fixtures and your FPL points refresh about every 3 hours.
- Scores also update live in the visitor's browser on matchdays.
- GitHub pauses scheduled refreshes after 60 quiet days. Any small edit, or **Enable workflow** in the Actions tab, restarts them.

## Quiz and dare emails
They go to itsonemorekit@gmail.com through FormSubmit, a free form service. The **first** message sent from the live site triggers an activation email to that inbox. Click the button in it once. Until then, visitors are offered an ordinary email link instead.

## Words, links, dares and quiz questions
All in `js/kits.js`. Press the pencil, edit, **Commit changes**. When your Facebook username is ready, replace the `facebook` link there.

## Social preview picture
Once you know your web address, open `index.html`, find `YOUR-ADDRESS` near the top, replace it, and remove the `<!--` and `-->` lines around that block.
