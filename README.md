# factory-docker-cloud-smoke

Toy repo for the pi-dark-factory **Docker Cloud Sandboxes** execution-mode smoke.

Zero dependencies. Run it with Bun:

```sh
PORT=8123 bun server.ts
```

`GET /` returns `toy-ok`. This repo is disposable and exists only to exercise one
factory lap end-to-end.
