import type { ProjectTranslation } from "@/lib/types/project";

export const projectTranslations: Readonly<Record<string, ProjectTranslation>> =
  {
    sonnely: {
      title: "Sonnely",
      englishTitle: "Apple Music Desktop Client",
      summary:
        "An open source desktop app for listening to Apple Music on Windows, macOS and Linux, with lyrics that follow the song.",
      description:
        "Sonnely is an open source Apple Music client for Windows, macOS and Linux. I built the web player with Next.js and MusicKit JS, and it ships as a desktop app on Windows and macOS wrapped with Tauri and Rust.",
      year: "2026.12.05 – present",
      status: "In development",
      imageAlt: "Sonnely logo on a dark background",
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
      imageAlt:
        "Network diagram with R1 at headquarters and R3 at the branch connected by an IPsec tunnel",
    },
    "intrusion-detection": {
      title: "Intrusion Detection and Blocking with Suricata",
      englishTitle: "Intrusion Detection Lab",
      summary:
        "Set up Suricata on a firewall to detect port scans, web attacks and HTTP floods, and to block the attacking address automatically with nftables.",
      description:
        "A personal project in which I used three Debian virtual machines on VMware as an external PC, a firewall and a web server, then attacked, detected and blocked the traffic myself. When Suricata finds an attack, a script adds the source address to an nftables block list for 10 minutes. I sent the same attacks before and after blocking to compare the results, and checked that normal access still worked.",
      year: "2026.12",
      status: "Built and verified",
      imageAlt:
        "Diagram in which Suricata on fw detects attacks from the external attacker and nftables blocks them",
    },
    fitai: {
      title: "FitAI",
      englishTitle: "AI Virtual Fitting & Styling",
      summary:
        "A Flutter app that previews how clothes look on you from your own photo, and helps you explore outfits with a wardrobe and an AI stylist.",
      description:
        "FitAI is an AI virtual fitting app that uses a full-body photo and clothing images to preview how an outfit looks. It has home, wardrobe, virtual fitting, AI chat and profile screens. You can pick items saved in your wardrobe for a fitting and save the results. Gemini generates the fitting images, which are then checked to confirm that the person is preserved and the clothes were applied. The OpenAI API powers a fashion styling chat that takes earlier messages into account. AI API calls and secret keys are handled in Supabase Edge Functions, not in the app.",
      year: "2026",
      status: "In development",
      imageAlt: "FitAI logo with phone mockups of the AI virtual fitting app",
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
      imageAlt:
        "The function list and main function of the 2048 executable in IDA",
    },
  };
