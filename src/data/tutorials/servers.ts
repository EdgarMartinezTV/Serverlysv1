import type { Tutorial } from "./types";

/**
 * Servers & VPS tutorials: jobs done on a server you control yourself, over
 * SSH, rather than in cPanel.
 *
 * SOURCES for self-host-n8n-on-a-vps (checked 2026-12-13):
 *   · n8n's official Docker Compose guide (docs.n8n.io, "Use Docker Compose"):
 *     the .env variables, the compose.yaml (copied exactly, Traefik + n8n,
 *     image n8nio/n8n, port 127.0.0.1:5678, volumes n8n_data →
 *     /home/node/.n8n and traefik_data → /letsencrypt, ./local-files →
 *     /files), `sudo docker compose up -d`. The page notes N8N_WEBHOOK_URL
 *     exists from n8n 2.30.0 (earlier versions use WEBHOOK_URL); the latest
 *     n8n release on 2026-12-13 was n8n@3.5.6, so the official file applies.
 *   · n8n "Update n8n" (Docker Compose: pull, down, up -d) and "Back up and
 *     restore" (the .n8n folder holds the SQLite database AND the encryption
 *     key; stop n8n before copying it; in Docker it is the n8n_data volume).
 *   · Docker's "Install Docker Engine on Ubuntu" (apt repository with the
 *     deb822 docker.sources file, packages docker-ce docker-ce-cli
 *     containerd.io docker-buildx-plugin docker-compose-plugin, hello-world
 *     test; supports Ubuntu 22.04, 24.04 and 26.04 LTS) and its warning that
 *     ports published by Docker bypass ufw rules.
 *   · Compose names volumes <project>_<volume>, the project being the folder
 *     name, hence n8n-compose_n8n_data. The tutorial tells the reader to
 *     confirm with `docker volume ls` rather than trusting that.
 *   · sshd reads /etc/ssh/sshd_config.d/*.conf in lexical order and keeps the
 *     FIRST value for each keyword, so the hardening file is named 01-… to win
 *     over a cloud-init 50-cloud-init.conf that may re-enable passwords.
 *
 * Serverlys VPS is "coming soon" and not orderable (vps-hosting page): the
 * tutorial says so and works on any provider's Ubuntu VPS. IPs use the
 * documentation range 203.0.113.x.
 */
export const serverTutorials: readonly Tutorial[] = [
  {
    slug: "self-host-n8n-on-a-vps",
    published: "2026-12-13",
    title: "How to Self-Host n8n on a VPS: Complete Installation Guide",
    summary:
      "Run your own n8n automation server on an Ubuntu VPS with Docker Compose and automatic HTTPS, then back it up and keep it updated.",
    category: "Servers & VPS",
    minutes: 60,
    intro:
      "n8n is a tool for automations: when a form comes in, add the person to a spreadsheet and send them an email, without anyone doing it by hand. You can pay for n8n's cloud, or run it yourself on a small rented server, a VPS, where you keep full control of your data and pay for the server rather than per workflow. This guide takes a brand-new Ubuntu server to a working n8n at https://n8n.yourdomain.com, using the setup n8n itself documents: Docker Compose, with Traefik getting a free https certificate for you. Running your own server means you are also its caretaker, so the last steps cover backups, updates and security.",
    terms: [
      "vps",
      "ubuntu",
      "terminal",
      "ssh",
      "ssh-key",
      "sudo",
      "firewall",
      "port",
      "domain",
      "subdomain",
      "dns",
      "a-record",
      "ip-address",
      "propagation",
      "docker",
      "container",
      "docker-volume",
      "docker-compose",
      "env-file",
      "reverse-proxy",
      "ssl",
      "https",
      "n8n",
      "webhook",
      "backup",
    ],
    done:
      "Opening https://n8n.yourdomain.com in a private window shows a padlock and your n8n sign-in page. A Webhook node's Production URL starts with https://n8n.yourdomain.com/, and you have a dated backup file of the n8n data saved somewhere other than the server.",
    before: [
      "An Ubuntu 24.04 LTS VPS (26.04 LTS works with the same steps) from any provider, with its public IP address and either the root password or an SSH key. Serverlys VPS is coming soon and cannot be ordered yet, so use any provider's Ubuntu VPS for now. 2 GB of memory is a comfortable start for a small n8n.",
      "A domain you own and access to its DNS records, so you can point a subdomain such as n8n.yourdomain.com at the server.",
      "An email address for the https certificate notices.",
      "A terminal on your own computer: Terminal on a Mac, PowerShell or Windows Terminal on Windows. Every command in this guide is typed there and confirmed with Enter.",
      "About an hour. Most of it is waiting for installs and DNS.",
    ],
    steps: [
      {
        title: "Note your server's IP address",
        detail:
          "When your VPS is created, the provider's dashboard shows its public IPv4 address, four numbers separated by dots. This guide uses 203.0.113.10 as an example: replace it with yours everywhere. Choose Ubuntu 24.04 LTS as the operating system if you have not already. If the provider offers to add an SSH key during setup, do it; it is safer than a password.",
        where: ["Your VPS provider's dashboard", "Servers", "Your new server", "IPv4 address"],
        check: "You have the server's IP address written down, and the dashboard shows the server as running with Ubuntu 24.04.",
      },
      {
        title: "Point a subdomain at the server",
        detail:
          "Add an A record so that n8n.yourdomain.com leads to your server. The name is n8n (or any subdomain you prefer) and the value is your server's IP address. If your domain uses the Serverlys nameservers, do this in cPanel's Zone Editor as shown below; elsewhere, use your DNS provider's DNS settings, which have the same three fields. Do it now: it can take a little while to reach everyone, and the https certificate in step 12 only works once it has.",
        where: ["cPanel", "Domains", "Zone Editor", "Manage", "Add Record"],
        shot: { id: "zone-add-record", caption: "In cPanel's Zone Editor, add an A record named n8n with your VPS's IP address as the value." },
        code: "Type:  A\nName:  n8n\nValue: 203.0.113.10\n\n# Check it from your computer's terminal (Mac or Linux):\ndig +short n8n.yourdomain.com",
        check: "dig +short n8n.yourdomain.com prints your server's IP address. On Windows, use nslookup n8n.yourdomain.com, or Google's free checker at toolbox.googleapps.com/apps/dig.",
      },
      {
        title: "Connect to the server with SSH",
        detail:
          "Open the terminal on your computer and connect as root, the server's built-in administrator. The first time, you are asked whether you trust the server's fingerprint: type yes. If you set up a password instead of a key, type it when asked; nothing appears on screen as you type, which is normal.",
        where: ["Your computer", "Terminal or PowerShell"],
        code: "ssh root@203.0.113.10",
        check: "The prompt changes to something like root@your-server:~#. Every command from now on runs on the server.",
      },
      {
        title: "Install the latest updates",
        detail:
          "A new server is usually missing recent security fixes. Refresh the list of available updates and install them. If a pink or purple screen asks which services to restart, accept the default with Enter. If the server says a restart is required, type reboot, wait a minute and connect again as in step 3.",
        where: ["VPS terminal (SSH)"],
        code: "apt update && apt upgrade -y",
        check: "The commands finish and the prompt comes back with no red error lines.",
      },
      {
        title: "Create your own user with sudo rights",
        detail:
          "Working as root all the time means one typo can damage the whole system. Create a normal user for yourself (n8nadmin here; any name works), give it administrator rights through sudo, and copy root's SSH key to it so you can log in the same way. If you log in with a password rather than a key, the last command just copies an empty folder, which does no harm.",
        where: ["VPS terminal (SSH)"],
        code: "adduser n8nadmin\nusermod -aG sudo n8nadmin\nrsync --archive --chown=n8nadmin:n8nadmin ~/.ssh /home/n8nadmin",
        check: "Leave this window open. In a NEW terminal window, ssh n8nadmin@203.0.113.10 logs you in, and sudo whoami answers root after you type the new user's password.",
      },
      {
        title: "Turn on the firewall",
        detail:
          "Allow only the three things this server needs: SSH so you can log in, and ports 80 and 443 for the website traffic Traefik handles. Everything else is blocked. Allow OpenSSH before enabling the firewall, or you lock yourself out. From here on, work as n8nadmin.",
        where: ["VPS terminal (SSH) as n8nadmin"],
        code: "sudo ufw allow OpenSSH\nsudo ufw allow 80/tcp\nsudo ufw allow 443/tcp\nsudo ufw enable\nsudo ufw status",
        check: "sudo ufw status shows Status: active, with OpenSSH, 80/tcp and 443/tcp listed as ALLOW.",
      },
      {
        title: "Switch off root and password logins (if you use an SSH key)",
        detail:
          "Skip this step if you log in with a password: it would lock you out. If you log in with an SSH key, these two settings stop the most common attack on servers, bots guessing the root password around the clock. The file name starts with 01 on purpose: the server uses the first value it reads, and some providers add their own file that turns passwords back on. Check the settings with sshd -t before restarting, and keep your current window open until a new login works.",
        where: ["VPS terminal (SSH) as n8nadmin"],
        code: "printf 'PermitRootLogin no\\nPasswordAuthentication no\\n' | sudo tee /etc/ssh/sshd_config.d/01-hardening.conf\nsudo sshd -t && sudo systemctl restart ssh",
        check: "In a new terminal window, ssh n8nadmin@203.0.113.10 still works, and ssh root@203.0.113.10 is refused with Permission denied.",
      },
      {
        title: "Add Docker's official software source",
        detail:
          "Install Docker from Docker's own repository rather than Ubuntu's older package, as Docker's documentation recommends. These commands add Docker's signing key and repository. Paste them as one block.",
        where: ["VPS terminal (SSH) as n8nadmin"],
        code: "sudo apt update\nsudo apt install ca-certificates curl\nsudo install -m 0755 -d /etc/apt/keyrings\nsudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc\nsudo chmod a+r /etc/apt/keyrings/docker.asc\n\nsudo tee /etc/apt/sources.list.d/docker.sources <<EOF\nTypes: deb\nURIs: https://download.docker.com/linux/ubuntu\nSuites: $(. /etc/os-release && echo \"${UBUNTU_CODENAME:-$VERSION_CODENAME}\")\nComponents: stable\nArchitectures: $(dpkg --print-architecture)\nSigned-By: /etc/apt/keyrings/docker.asc\nEOF\n\nsudo apt update",
        check: "The last sudo apt update lists a line containing download.docker.com and ends without errors.",
      },
      {
        title: "Install Docker Engine and Docker Compose",
        detail:
          "Install Docker and its Compose plugin, then run Docker's small test container. It downloads a tiny image, prints a message and exits.",
        where: ["VPS terminal (SSH) as n8nadmin"],
        code: "sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin\nsudo docker run hello-world\ndocker compose version",
        check: "You see \"Hello from Docker!\" and docker compose version prints a version number.",
      },
      {
        title: "Create the n8n folder and its .env file",
        detail:
          "Make a folder for n8n, a local-files folder inside it for files n8n can read and write, and the .env file that holds your settings. Open the file in nano, the simple editor built into Ubuntu, paste the lines below with your own domain, timezone and email, then save with Ctrl+O, Enter and exit with Ctrl+X. GENERIC_TIMEZONE controls when scheduled workflows run; use your own zone name, such as America/Chicago or Europe/London.",
        where: ["VPS terminal (SSH) as n8nadmin"],
        code: "mkdir ~/n8n-compose\ncd ~/n8n-compose\nmkdir local-files\nnano .env\n\n# Paste into .env, then edit the values:\nDOMAIN_NAME=yourdomain.com\nSUBDOMAIN=n8n\nGENERIC_TIMEZONE=America/New_York\nSSL_EMAIL=you@yourdomain.com",
        check: "cat .env shows your four lines, and ls shows the local-files folder.",
      },
      {
        title: "Create compose.yaml",
        detail:
          "This is the file from n8n's official Docker Compose guide. It runs two containers: Traefik, the reverse proxy that answers on ports 80 and 443 and gets the https certificate, and n8n itself. n8n's port 5678 is only opened on 127.0.0.1, the server talking to itself, so the outside world can only reach n8n through Traefik's https. Your n8n data lives in the n8n_data volume. Still in ~/n8n-compose, run nano compose.yaml, paste the whole file exactly as written (indentation matters), save and exit.",
        where: ["VPS terminal (SSH) as n8nadmin", "~/n8n-compose", "nano compose.yaml"],
        code: "services:\n  traefik:\n    image: \"traefik\"\n    restart: always\n    command:\n      - \"--api.insecure=true\"\n      - \"--providers.docker=true\"\n      - \"--providers.docker.exposedbydefault=false\"\n      - \"--entrypoints.web.address=:80\"\n      - \"--entrypoints.web.http.redirections.entryPoint.to=websecure\"\n      - \"--entrypoints.web.http.redirections.entrypoint.scheme=https\"\n      - \"--entrypoints.websecure.address=:443\"\n      - \"--certificatesresolvers.mytlschallenge.acme.tlschallenge=true\"\n      - \"--certificatesresolvers.mytlschallenge.acme.email=${SSL_EMAIL}\"\n      - \"--certificatesresolvers.mytlschallenge.acme.storage=/letsencrypt/acme.json\"\n    ports:\n      - \"80:80\"\n      - \"443:443\"\n    volumes:\n      - traefik_data:/letsencrypt\n      - /var/run/docker.sock:/var/run/docker.sock:ro\n\n  n8n:\n    image: n8nio/n8n\n    restart: always\n    ports:\n      - \"127.0.0.1:5678:5678\"\n    labels:\n      - traefik.enable=true\n      - traefik.http.routers.n8n.rule=Host(`${SUBDOMAIN}.${DOMAIN_NAME}`)\n      - traefik.http.routers.n8n.tls=true\n      - traefik.http.routers.n8n.entrypoints=web,websecure\n      - traefik.http.routers.n8n.tls.certresolver=mytlschallenge\n      - traefik.http.middlewares.n8n.headers.SSLRedirect=true\n      - traefik.http.middlewares.n8n.headers.STSSeconds=315360000\n      - traefik.http.middlewares.n8n.headers.browserXSSFilter=true\n      - traefik.http.middlewares.n8n.headers.contentTypeNosniff=true\n      - traefik.http.middlewares.n8n.headers.forceSTSHeader=true\n      - traefik.http.middlewares.n8n.headers.SSLHost=${DOMAIN_NAME}\n      - traefik.http.middlewares.n8n.headers.STSIncludeSubdomains=true\n      - traefik.http.middlewares.n8n.headers.STSPreload=true\n      - traefik.http.routers.n8n.middlewares=n8n@docker\n    environment:\n      - N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS=true\n      - N8N_HOST=${SUBDOMAIN}.${DOMAIN_NAME}\n      - N8N_PORT=5678\n      - N8N_PROTOCOL=https\n      - NODE_ENV=production\n      - N8N_WEBHOOK_URL=https://${SUBDOMAIN}.${DOMAIN_NAME}/\n      - GENERIC_TIMEZONE=${GENERIC_TIMEZONE}\n      - TZ=${GENERIC_TIMEZONE}\n      - N8N_RESTRICT_FILE_ACCESS_TO=/files\n    volumes:\n      - n8n_data:/home/node/.n8n\n      - ./local-files:/files\n\nvolumes:\n  n8n_data:\n  traefik_data:",
        check: "sudo docker compose config runs without errors and prints the file back with your real domain filled in where ${SUBDOMAIN}.${DOMAIN_NAME} was.",
      },
      {
        title: "Start n8n",
        detail:
          "Start both containers in the background. Docker downloads the Traefik and n8n images the first time, which takes a minute or two. Traefik then asks Let's Encrypt for a certificate for n8n.yourdomain.com; this only succeeds if the A record from step 2 already points at this server and port 443 is open. To watch n8n start, follow its log and press Ctrl+C to stop watching (n8n keeps running).",
        where: ["VPS terminal (SSH) as n8nadmin", "~/n8n-compose"],
        code: "sudo docker compose up -d\nsudo docker compose ps\nsudo docker compose logs -f n8n",
        check: "sudo docker compose ps lists both traefik and n8n with a status of Up, and the n8n log says the editor is accessible, with no repeating errors.",
      },
      {
        title: "Open n8n and create the owner account",
        detail:
          "Open https://n8n.yourdomain.com in your browser. The first screen asks you to set up the owner account: your email, name and a strong password. Do this straight away, because until an owner exists, the first person to reach this page can claim it. Store the password in a password manager.",
        where: ["Your browser", "https://n8n.yourdomain.com", "Set up owner account"],
        check: "The page shows a padlock (no certificate warning), and after creating the owner you land in the n8n editor.",
      },
      {
        title: "Check that webhooks use your https address",
        detail:
          "Webhooks are how other apps start your workflows, so their addresses must be right. Create a new workflow, add a Webhook node and look at its Production URL. It is built from the N8N_WEBHOOK_URL line in compose.yaml. If it shows localhost or http, the .env values are wrong: fix them and run sudo docker compose up -d again.",
        where: ["n8n editor", "Create workflow", "Add first step", "Webhook", "Production URL"],
        check: "The Production URL starts with https://n8n.yourdomain.com/webhook/.",
      },
      {
        title: "Back up the n8n data volume",
        detail:
          "Everything that matters is in the n8n_data volume: your workflows, saved credentials, users and the encryption key that unlocks those credentials. Without that key, a backup of the database cannot decrypt your credentials, so back up the whole volume. n8n's documentation says to stop n8n before copying its database, which these commands do for a few seconds. First confirm the volume's real name: Docker puts the folder name in front, so it is normally n8n-compose_n8n_data. The backup file contains secrets, so treat it like a password.",
        where: ["VPS terminal (SSH) as n8nadmin", "~/n8n-compose"],
        code: "sudo docker volume ls\nmkdir -p ~/n8n-backups\nsudo docker compose stop n8n\nsudo docker run --rm -v n8n-compose_n8n_data:/data:ro -v ~/n8n-backups:/backup alpine tar czf /backup/n8n-data-$(date +%F).tar.gz -C /data .\nsudo docker compose start n8n\nls -lh ~/n8n-backups",
        check: "ls shows a file such as n8n-data-2026-12-13.tar.gz that is larger than a few kilobytes, and n8n opens again in your browser.",
      },
      {
        title: "Copy the backup off the server",
        detail:
          "A backup that only lives on the server disappears with the server. From a terminal on your own computer (not the SSH window), download the backup files. Repeat steps 15 and 16 on a schedule that matches how much work you could bear to lose, and before every update.",
        where: ["Your computer", "Terminal or PowerShell"],
        code: "scp 'n8nadmin@203.0.113.10:~/n8n-backups/*.tar.gz' .",
        check: "The .tar.gz file is now in the folder your terminal was in on your own computer.",
      },
      {
        title: "Update n8n safely",
        detail:
          "n8n releases updates often, including security fixes. Take a backup first (step 15), then pull the new images and recreate the containers; your data stays in the volume. Read n8n's release notes before a big version jump, because major versions can change how things behave.",
        where: ["VPS terminal (SSH) as n8nadmin", "~/n8n-compose"],
        code: "cd ~/n8n-compose\nsudo docker compose pull\nsudo docker compose down\nsudo docker compose up -d",
        check: "sudo docker compose ps shows both containers Up and recently created, and your workflows are all there when you sign in.",
      },
      {
        title: "Keep Ubuntu patching itself",
        detail:
          "Ubuntu Server can install security updates on its own through a package called unattended-upgrades. Make sure it is installed and switched on. Choose Yes when asked whether to download and install stable updates automatically.",
        where: ["VPS terminal (SSH) as n8nadmin"],
        code: "sudo apt install unattended-upgrades\nsudo dpkg-reconfigure --priority=low unattended-upgrades",
        check: "cat /etc/apt/apt.conf.d/20auto-upgrades shows both lines ending in \"1\";",
      },
    ],
    gotcha:
      "Assuming the ufw firewall protects every container. Docker's documentation warns that ports published by Docker bypass ufw rules. That is why n8n's port is published only on 127.0.0.1 in the official compose.yaml: if you change it to plain \"5678:5678\", n8n becomes reachable over unencrypted http from the whole internet, whatever ufw says.",
    products: ["/vps-hosting", "/automations"],
    related: ["add-a-or-cname-record", "lower-ttl-before-migration", "restore-a-backup"],
  },
];
