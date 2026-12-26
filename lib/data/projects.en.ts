import type { ProjectTranslation } from "@/lib/types/project";

export const projectTranslations: Readonly<Record<string, ProjectTranslation>> =
  {
    sonnely: {
      title: "Sonnely",
      englishTitle: "Apple Music Desktop Client",
      summary:
        "An open source desktop app for listening to Apple Music on Windows, macOS and Linux, with lyrics that follow the song.",
      description:
        "Sonnely is an open source Apple Music client for Windows, macOS and Linux. You can browse recommendations on the home screen and follow the lyrics in time with the song on the playback screen.",
      year: "2026.12.05 – present",
      status: "In development",
      imageAlt: "Sonnely logo on a dark background",
      contributions: [
        "Built the web player with Next.js and used MusicKit JS for Apple Music sign-in and playback.",
        "Wrapped the web player with Tauri and Rust on Windows and macOS and added automatic updates. On Linux, the player opens in an app window of a Chromium-based browser so that protected audio can play.",
        "Connected the Media Session API so that playback can be controlled from the lock screen and with keyboard media keys.",
      ],
      troubleshooting: [
        {
          title: "Cutting the install size by moving from Electron to Tauri",
          problem:
            "The castLabs Electron app shipped its own copy of Chromium, so the installer was large. The VMP signature needed to play full songs had to be redone after every npm install, and its token had to be renewed every month.",
          solution:
            "On December 9, 2026, I rebuilt the desktop app with Tauri 2. It loads the web app in WebView2 on Windows and WKWebView on macOS. On Windows, Edge's Widevine plays full songs without a VMP signature.",
          result:
            "The Windows installer dropped to about 1.5 MB at the time of the move and is now about 2.2 MB. The VMP signing step is also gone from the release process.",
        },
        {
          title: "Stuttering word-by-word lyrics",
          problem:
            "The playback position was written to React state every 100 ms, so the entire lyrics view rendered again each time. The longer a song played, the more the word highlighting stuttered.",
          solution:
            "React now renders the lyrics view again only when the current line changes. The progress of each word and the dots shown during instrumental breaks are drawn directly to the DOM with requestAnimationFrame, in step with the playback time.",
          result:
            "Each word fills with color smoothly without rendering the whole lyrics view over and over.",
        },
        {
          title: "Reducing the wait before the next song plays",
          problem:
            "Playback information was requested only after a song was clicked, and opening a new connection to Apple's playback server took 2 to 5 seconds. After about 10 seconds without a request, the connection was dropped silently and the next request failed with “Failed to fetch”.",
          solution:
            "Hovering over a song now fetches its playback information and the start of its audio in advance, and clicking it passes the prepared item straight to setQueue. MusicKit's prepareToPlay can interrupt the transition of the current song, so it is used only for the song that will actually play next. Information for up to 30 songs is cached for 10 minutes, and a small request every 5 seconds keeps the connection open while the app is in use.",
          result:
            "Clicking a prepared song starts playback without requesting its information again or opening a new connection.",
        },
        {
          title: "Rate limit errors when playing everything",
          problem:
            "When the queue was created from song IDs, MusicKit looked up the metadata again by sending 7 requests of 16 songs each at the same time. Apple's server returned HTTP 429 and playback did not start.",
          solution:
            "I passed the song information that was already loaded with setQueue({ items }) instead of calling setQueue({ songs: ids }).",
          result:
            "Playing everything now starts without any extra metadata requests.",
        },
        {
          title: "Telling identical songs apart in the queue",
          problem:
            "Song IDs were used both as React keys and to decide which item to move, so when the same song was added more than once, the selected item could not be identified.",
          solution:
            "I changed the queue to render and move items by their position instead of their song ID.",
          result:
            "Only the selected item moves, even when the same song appears several times.",
        },
      ],
    },
    "hq-branch-vpn": {
      title: "HQ–Branch IPsec VPN",
      englishTitle: "Site-to-Site VPN Lab",
      summary:
        "Connected a headquarters network and a branch network with an IPsec tunnel, then set up the firewall and DNS so that branch PCs reach the HQ server at its internal address.",
      description:
        "A personal project in which I used seven Debian virtual machines on VMware to create a headquarters, a branch and an internet segment, and connected the two sites with an IPsec tunnel. The tunnel uses AES-256-GCM, and the firewall has a rule that identifies traffic decrypted from the tunnel. I also captured packets on the internet segment to confirm that traffic between the two sites is encrypted.",
      year: "2026.12",
      status: "Built and verified",
      image: "/projects/hq-branch-vpn/topology-en.png",
      imageAlt:
        "Network diagram with R1 at headquarters and R3 at the branch connected by an IPsec tunnel",
      contributions: [],
      troubleshooting: [],
    },
    fitai: {
      title: "FitAI",
      englishTitle: "AI Virtual Fitting & Styling",
      summary:
        "A Flutter app that previews how clothes look on you from your own photo, and helps you explore outfits with a wardrobe and an AI stylist.",
      description:
        "FitAI is an AI virtual fitting app that uses a full-body photo and clothing images to preview how an outfit looks. It has home, wardrobe, virtual fitting, AI chat and profile screens. You can pick items saved in your wardrobe for a fitting and save the results. Gemini generates the fitting images, which are then checked to confirm that the person is preserved and the clothes were applied. The OpenAI API powers a fashion styling chat that takes earlier messages into account.",
      year: "2026",
      status: "In development",
      imageAlt: "FitAI logo with phone mockups of the AI virtual fitting app",
      contributions: [
        "Built the main screens and the image selection flow in Flutter, and kept the fitting selection when moving between screens.",
        "Implemented virtual fitting with a full-body photo and up to two clothing images, checking each result and generating it again when needed.",
        "Separated the app from the server so that AI API calls and secret keys are handled in Supabase Edge Functions.",
        "Stored wardrobe data and fitting results on the device so that they are restored when the app is opened again.",
        "Sent completed questions and answers with each new request to keep the context of the chat, and made failed requests retry without creating duplicates.",
      ],
      troubleshooting: [
        {
          title: "Blocking results that return the original photo",
          problem:
            "When the AI returned the original photo without putting the clothes on, the result was still treated as a success.",
          solution:
            "I compared the Base64 data of the generated image with the uploaded photos of the person, the clothing and the additional clothing. If it matches any input, it is not used as a result, and the image is generated again with a correction instruction.",
          result:
            "Images identical to the original are never shown as results and are generated again automatically with a correction instruction.",
        },
        {
          title: "Speeding up the fitting response",
          problem:
            "Generating, checking and generating again added up, so responses were slow and sometimes took longer than 120 seconds.",
          solution:
            "I replaced the checking model, Gemini 2.5 Flash, with 3.5 Flash-Lite and set thinkingLevel to minimal. The whole process has an 85-second limit, and no new attempt starts when less than 30 seconds remain. Input images are compressed to a maximum width of 1800px at quality 88 before they are sent.",
          result:
            "Across 5 measurements on the deployed server, the average response time dropped to 22.2 seconds.",
        },
      ],
    },
    "2048-reverse-engineering": {
      title: "2048 Reverse Engineering & Binary Patching",
      englishTitle: "Reverse Engineering",
      summary:
        "Analyzed the 2048 executable in IDA and patched the binary to change the points awarded, without touching the source code.",
      description:
        "I analyzed the executable of the open source game 2048 in IDA, found the logic that calculates the score, and changed the points awarded by patching the binary instead of editing the source code.",
      year: "2026",
      status: "Analyzed and patched",
      imageAlt: "The 2048 game running after the binary patch",
      contributions: [],
      troubleshooting: [],
    },
    soundmotion: {
      title: "Sound Motion",
      englishTitle: "SoundMotion",
      summary:
        "A responsive music player that moves naturally from finding music to playing it.",
      description:
        "SoundMotion is a music player that moves naturally from finding music to playing it. The layout centers on album art and track information to keep the focus on the music, with a dark theme and a responsive interface that is comfortable on any screen.",
      year: "2026",
      status: "Development ended",
      imageAlt: "SoundMotion music visualizer screen",
      contributions: [
        "Defined the main features and screens, and designed the overall project structure from finding music to playing it.",
        "Designed and built a responsive web UI around the user flow, so that it works consistently across screen sizes.",
        "Built the music player with Canvas and kept the playback state and the on-screen information in sync.",
      ],
      troubleshooting: [
        {
          title: "Frequent re-renders caused by Canvas updates",
          problem:
            "Real-time Canvas values were kept in useState, so the React component rendered again every time a value changed and the screen stuttered.",
          solution:
            "I moved the fast-changing Canvas values to useRef, separating them from React state and removing unnecessary re-renders.",
          result:
            "Rendering performance improved and the Canvas animation became smoother. I learned that useRef works well for values that change often but do not need to trigger a React render.",
        },
        {
          title: "Audio state and screen state out of sync",
          problem:
            "The play button, elapsed time and selected track were managed separately, so the screen did not always match what the audio was actually doing.",
          solution:
            "I combined the current track, the playing state and the playback time into a single flow of state, and updated the screen from audio events.",
          result:
            "The player information now updates immediately when the track changes or the playback position moves.",
        },
        {
          title: "Player layout problems on small screens",
          problem:
            "As the screen got narrower, the album information overlapped the playback controls and some buttons became too small to tap.",
          solution:
            "I designed a responsive layout that rearranges the information and controls for each screen size, and simplified the mobile interface around the core features.",
          result:
            "The most important information stays prominent on both desktop and mobile, and the main playback controls are easy to use.",
        },
      ],
    },
    "developer-portfolio": {
      title: "Portfolio Blog",
      englishTitle: "Developer Portfolio",
      summary:
        "A responsive portfolio website that presents my profile, skills, awards and projects in one place.",
      description:
        "A personal portfolio website built with the Next.js App Router and TypeScript. The home page introduces my profile, skills and awards, and the projects page lists my work. Each project leads to a detail page that covers what I did and how I solved problems. The site also supports mobile screens and the system theme setting.",
      year: "2026",
      status: "In development",
      imageAlt: "Home page of the portfolio website in dark mode",
      contributions: [],
      troubleshooting: [],
    },
  };
