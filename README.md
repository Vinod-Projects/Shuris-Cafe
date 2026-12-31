# Shuri’s Cafe

Menu, cart, WhatsApp ordering, order tracking, table bookings and an admin panel. Needs Node.js 22.13 or newer. No packages to install.

## Run it

1. Copy `.env.example` to `.env` and set `ADMIN_PASSWORD` (at least 10 characters).
2. `npm start`
3. Open http://localhost:3000. The admin panel is at `/admin`, tracking is at `/track`.

## Still to fill in

In `js/config.js`: `mapUrl`, `instagram` and `fssai`. Each stays hidden on the site until it has a value.

## Change things

- `js/config.js`: phone, email, address, hours, delivery terms, UPI.
- `js/menu.js`: dishes and prices. `SHURIS_OFFERS` holds the New Year discounts and cakes, which leave the site by themselves after `lastDay`.

Restart the server after editing either file, because it checks prices itself.

## How orders work

Placing an order saves it and gives the customer an ID such as `SHU_3112_001`: day, month, then that day's order number. They then send it on WhatsApp.
In the admin panel you confirm the final amount and move the order along. The tracking page updates every 15 seconds.
Only the phone that placed an order can change it, and only until you confirm it.
Anyone with an order ID can see its dishes, total and status, but not the name, phone or address.

The admin panel also marks dishes out of stock, changes prices, adds and removes dishes, lists orders by date and counts visitors. Its menu changes win over `js/menu.js`.
Table and party bookings go to WhatsApp only. They are not saved on the server.

Orders are kept in `data/orders.db`. Back that folder up.

## Put it online

It runs on the same Hostinger server as The Sarkar, as its own Docker project behind Traefik.

1. In the DNS settings of `vjsolutions.tech`, add an **A record**: name `shuris`, with the same IP address as `thesarkar`. Wait until it resolves.
2. From this folder, create the server folders and copy the files (replace `SERVER` with the server's host name):

       ssh root@SERVER "mkdir -p /docker/shuris/site /docker/shuris/data && chown 1000:1000 /docker/shuris/data"
       scp deploy/docker-compose.yml deploy/backup.sh root@SERVER:/docker/shuris/
       scp -r index.html track.html admin.html offline.html sw.js manifest.webmanifest server.js package.json css js images root@SERVER:/docker/shuris/site/

3. On the server, create `/docker/shuris/.env` with one line, `ADMIN_PASSWORD=your-password` (at least 10 characters).
4. Start it: `cd /docker/shuris && docker compose up -d`
5. Open https://shuris.vjsolutions.tech and place a test order.

To publish a change, run the last `scp` line again, then `docker compose restart` in `/docker/shuris`.
Never delete or overwrite `/docker/shuris/data`: it holds the orders.

## Backups

The server saves a checked copy of the orders every day at 4:30 am Indian time in `/docker/shuris/backups` and keeps the last 30.
`deploy/backup.sh` does it, started by `/etc/cron.d/shuris-backup`; `backup.log` in that folder shows each run. Run `/docker/shuris/backup.sh` to make one now.
The copies are on the same server, so keep some elsewhere too.

To restore one, on the server (this replaces all current orders):

    cd /docker/shuris && docker compose stop
    mkdir -p before-restore && mv data/orders.db* before-restore/
    gunzip -c backups/orders-YYYY-MM-DD.db.gz > data/orders.db && chown 1000:1000 data/orders.db
    docker compose start
