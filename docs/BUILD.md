# Install or build Time Atlas

| You want | Use |
|:--|:--|
| Every device in the house to open it | [Docker](#docker) |
| It on an Android phone or tablet, offline | [Android APK](#android-apk) |
| It in its own window on a computer | [Desktop app](#desktop-app) |
| An icon on the home screen, from your own server | [Web app](#web-app) |

GitHub builds the first three for you. Watch it under [Actions](https://github.com/Aveology/TimeAtlas/actions).

## Docker

It serves the atlas and a [read-only API](API.md) for its data. Run the finished image (Intel, AMD and ARM):

```bash
docker run -d --name time-atlas --restart unless-stopped -p 8789:80 ghcr.io/aveology/timeatlas:latest
```

Then open `http://YOUR-SERVER-IP:8789`. To update:

```bash
docker pull ghcr.io/aveology/timeatlas:latest
docker rm -f time-atlas
```

and run the first command again. Nothing is stored in the container, so nothing is lost.

**Build it yourself instead:**

```bash
git clone https://github.com/Aveology/TimeAtlas.git
cd TimeAtlas
docker compose up -d --build
```

For another port, put `PORT=9090` in front of the last command.

**Unraid:** in the Docker tab choose **Add Container**, set the repository to `ghcr.io/aveology/timeatlas:latest`, and add a port with container port `80` and host port `8789`. After that, use **Check for Updates**.

> [!IMPORTANT]
> The page has no login. Keep it on your home network, or put it behind a reverse proxy with a password.

## Android APK

The whole atlas is inside the app, so it works with no connection. It needs Android 8 or later.

**Install:** download [TimeAtlas-Android.apk](https://github.com/Aveology/TimeAtlas/releases/latest/download/TimeAtlas-Android.apk) on the phone and open it. Android asks once whether to allow installs from your browser. Builds between releases are under **Actions → Apps → a run → Artifacts**; those need a GitHub login and arrive as a zip.

**Build it yourself:** you need Node 24, Java 21 and the Android SDK (Android Studio includes the SDK), with `ANDROID_HOME` set. On Windows, use WSL or Git Bash.

```bash
VERSION=1.0.0 VERSION_CODE=1 bash app/android/build.sh
```

The app appears in `app/android/out/`.

### Signing, so that updates install

Android only installs an update signed with the same key as the version already there. Without a key of your own, every build gets a throwaway one, and you have to uninstall the old version first. To fix that for good, make a key once:

```bash
keytool -genkeypair -storetype PKCS12 -keystore time-atlas.p12 -alias time-atlas -keyalg RSA -keysize 3072 -validity 10000
base64 -w0 time-atlas.p12 > key.txt     # on a Mac: base64 -i time-atlas.p12 -o key.txt
```

On GitHub, open **Settings → Secrets and variables → Actions** and add:

| Secret | Value |
|:--|:--|
| `ANDROID_KEYSTORE_BASE64` | the contents of `key.txt` |
| `ANDROID_KEYSTORE_PASSWORD` | the password you chose |

Delete `key.txt`. Keep `time-atlas.p12` and the password somewhere safe, and never commit them. If they are lost, nobody can update the installed apps.

## Desktop app

| System | Download |
|:--|:--|
| Windows | [TimeAtlas-Windows.exe](https://github.com/Aveology/TimeAtlas/releases/latest/download/TimeAtlas-Windows.exe) |
| Mac with an Apple chip (M1 or later) | [TimeAtlas-Mac-Apple-chip.dmg](https://github.com/Aveology/TimeAtlas/releases/latest/download/TimeAtlas-Mac-Apple-chip.dmg) |
| Mac with an Intel chip | [TimeAtlas-Mac-Intel.dmg](https://github.com/Aveology/TimeAtlas/releases/latest/download/TimeAtlas-Mac-Intel.dmg) |
| Linux on Intel or AMD | [TimeAtlas-Linux.AppImage](https://github.com/Aveology/TimeAtlas/releases/latest/download/TimeAtlas-Linux.AppImage) |

Not sure which Mac you have? Look under **Apple menu → About This Mac**. Older versions are on the [Releases](https://github.com/Aveology/TimeAtlas/releases) page.

The apps are not signed with a paid certificate, so the first time:

- **Windows:** choose **More info → Run anyway**.
- **Mac:** open it once, then go to **System Settings → Privacy & Security → Open Anyway**.
- **Linux:** run `chmod +x` on the file first.

**Build it yourself** with Node 22.12 or later. It builds for the system you are on.

```bash
cd app/desktop
npm ci
npm start        # just try it
npm run build    # make the installer, in app/desktop/out/
```

## Web app

Open your own copy in a browser and choose **Install** or **Add to Home Screen**. Once it has loaded, it also works offline.

Browsers only allow the offline part over **https**, so put the Docker version behind a reverse proxy with a certificate. On a plain `http://` address you still get an icon, but it needs the server to be reachable.

## Make a release

```bash
git tag v1.0.0
git push origin v1.0.0
```

GitHub then builds everything, puts the apps on the Releases page and stores the image as `ghcr.io/aveology/timeatlas:1.0.0`. The files have the same names in every release, so the download links in the README always give the newest one. The text above the list of changes comes from [`.github/release-notes.md`](../.github/release-notes.md).

Set up the [signing key](#signing-so-that-updates-install) before the first release, or people will have to uninstall the Android app to update it.

## Change it

Edit the files in `site/`. To look at it, run `python3 -m http.server -d site 8000` and open <http://localhost:8000>. After changing data, or adding or removing a file in `site/`, run `node tools/export.js` and commit what it changes. GitHub stops the image build if that was forgotten. [CLAUDE.md](../CLAUDE.md) explains the code and how to add a topic.

**See what may be out of date:** `node tools/status.js` lists reigns, living people, missions, plans and the newest films. `node tools/status.js --check` finds mistakes the exporter cannot see.

**With Claude Code:** open this folder and use one of the two skills that come with it. Both look things up, show their sources and ask before changing the data.

| Skill | Does |
|:--|:--|
| `/update-atlas` | Brings what is here up to date: launches, reigns, royals who have turned 18, films. Add a topic to narrow it, such as `/update-atlas space` |
| `/extend-atlas` | Adds entries, or a whole new topic, such as `/extend-atlas more African music` |

**Test the API:** `node tools/test-api.js`, or `node tools/test-api.js http://localhost:8789` for a running container.
