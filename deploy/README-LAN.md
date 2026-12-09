# LAN deployment (single server, port 5173)

backend/.env must have: PORT=5173, DATABASE_URL, JWT_SECRET, ADMIN_USER, ADMIN_PASS_HASH,
ALLOWED_ORIGINS=http://192.168.10.64:5173 (or empty).

    cd ~/websites/flicmicrowaves-new-black
    chmod +x deploy/lan-build.sh && ./deploy/lan-build.sh      # build
    sed "s/CHANGE_ME_USER/$USER/g" deploy/flic-website.service | sudo tee /etc/systemd/system/flic-website.service
    sudo systemctl daemon-reload && sudo systemctl enable --now flic-website
    sudo ufw allow 5173/tcp        # if ufw is active
    curl http://127.0.0.1:5173/api/health

Public: http://192.168.10.64:5173/   Admin: http://192.168.10.64:5173/admin/login
Logs: journalctl -u flic-website -f
Hostinger: unchanged; admin still builds with base /admin/. Build with VITE_API_BASE_URL set if API is on another host.
