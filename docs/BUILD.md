# Install or build Time Atlas

| You want | Use |
|:--|:--|
| Every device in the house to open it | [Docker](#docker) |
| It on an Android phone or tablet, offline | [Android APK](#android-apk) |
| It in its own window on a computer | [Desktop app](#desktop-app) |
| An icon on the home screen, from your own server | [Web app](#web-app) |

GitHub builds the first three for you. Watch it under [Actions](https://github.com/Aveology/TimeAtlas/actions).

## Docker

Run the finished image (Intel, AMD and ARM):

```bash
docker run -d --name time-atlas --restart unless-stopped -p 8789:80 ghcr.io/aveology/timeatlas:latest
```

Then open `http://YOUR-SERVER-IP:8789`. To update:

```bash
docker pull ghcr.io/aveology/timeatlas:latest
docker rm -f time-atlas
```

and run the first command again. Nothing is stored in the container, so nothing is lost.

If the download is refused, the package is still private. The owner can change that once, on GitHub: **Packages → timeatlas → Package settings → Change visibility**.

**Build it yourself instead:**

```bash
git clone https://github.com/Aveology/TimeAtlas.git
cd TimeAtlas
docker compose up -d --build
```

For another port, put `PORT=9090` in front of the last command.

**Unraid:** in the Unraid terminal, get the code and run the installer. It adds Time Atlas to the Docker tab.

```bash
cd /mnt/user/appdata
git clone https://github.com/Aveology/TimeAtlas.git time-atlas   # or download the ZIP from GitHub and unpack it here
cd time-atlas
IMAGE=ghcr.io/aveology/timeatlas:latest bash install.sh
```

After that, use **Check for Updates** in the Docker tab. Leave out `IMAGE=…` to build on the server instead. In that case don't use “Force update”, because there is nothing to download.

> [!IMPORTANT]
> The page has no login. Keep it on your home network, or put it behind a reverse proxy with a password.

## Android APK

The whole atlas is inside the app, so it works with no connection. It needs Android 8 or later.

**Install:** download the `.apk` from [Releases](https://github.com/Aveology/TimeAtlas/releases) on the phone and open it. Android asks once whether to allow installs from your browser. Builds between releases are under **Actions → Apps → a run → Artifacts**; those need a GitHub login and arrive as a zip.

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

Download from [Releases](https://github.com/Aveology/TimeAtlas/releases): `.exe` for Windows, `.dmg` for a Mac (`arm64` for Apple chips, `x64` for Intel) or `.AppImage` for Linux.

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

GitHub then builds everything, puts the apps on the Releases page and stores the image as `ghcr.io/aveology/timeatlas:1.0.0`.

## Change it

Edit the files in `site/`. To look at it, run `python3 -m http.server -d site 8000` and open <http://localhost:8000>. After changing data, or adding or removing a file in `site/`, run `node tools/export.js` and commit what it changes. GitHub stops the image build if that was forgotten. [CLAUDE.md](../CLAUDE.md) explains the code and how to add a topic.
