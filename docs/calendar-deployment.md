# Deploy the calendar feed on Kubernetes

The Pages build publishes preformatted calendar events to `https://maximiliananzinger.github.io/c4p/calendar/v2.json`. Every replica reads this public snapshot over HTTPS and keeps an in-memory copy. The feed container includes a statically compiled Go binary and CA certificates. It runs as UID 65532 and needs outbound DNS and HTTPS, with no persistent volume or Kubernetes API access.

## Install

1. After the PR merges to `main`, wait for the **Build and publish** and **Publish calendar image** workflows. Verify the snapshot returns HTTP 200. The image workflow publishes `ghcr.io/maximiliananzinger/c4p-calendar:sha-<full-commit-sha>` and `:main` for Linux amd64 and arm64. For private GHCR packages, configure an image pull secret in your platform overlay or enable public package visibility.
2. Use the [Kustomize base](../deploy/calendar/) in your cluster's deployment repository. Pin the image to the published commit tag or registry digest using Kustomize's `images` field. A manual rebuild can update a commit tag with a patched Go toolchain; use the image digest when you need exactly the tested binary. The base has one replica, a ClusterIP Service on port 80, named port `http`, and initial resource requests of 10m CPU and 32 MiB memory. For a first installation from this checkout into an existing namespace, run:

   ```sh
   kubectl kustomize deploy/calendar
   kubectl -n "$NAMESPACE" apply -k deploy/calendar
   kubectl -n "$NAMESPACE" rollout status deployment/c4p-calendar
   kubectl -n "$NAMESPACE" port-forward service/c4p-calendar 8080:80
   ```

   From another terminal, `curl --fail 'http://127.0.0.1:8080/feed.ics?venue=iticse&dates=required'` should return a calendar.
3. Configure the cluster's existing Ingress or Gateway to route a stable public HTTPS hostname and path `/feed.ics` to Service `c4p-calendar` on port 80. Preserve query parameters and support GET and HEAD from unauthenticated calendar clients. Keep the health probes internal. Verify `curl --fail --head 'https://calendar.example.org/feed.ics?venue=iticse'` using your hostname.
4. Set the GitHub Actions repository variable `VITE_CALENDAR_FEED_URL` to that full public HTTPS URL ending in `/feed.ics`. Trigger **Build and publish** on `main` to rebuild Pages. Verify a filtered calendar link in the published site. The calendar page also works before subscriptions are configured.

## Operation

Each replica rechecks the snapshot at most once every five minutes during requests or readiness checks. A failed refresh retains its last valid snapshot and retries after 30 seconds. A new pod returns HTTP 503 with `Retry-After` until it loads a valid snapshot. `/livez` checks the HTTP process. `/readyz` succeeds when the replica has a usable snapshot. Upstream timeouts are five seconds. Use `kubectl -n "$NAMESPACE" logs deployment/c4p-calendar` to inspect refresh errors.

Catalog updates require only a successful Pages deployment. For a service release or rollback, change the image pin and roll out the Deployment. Keep the public hostname and path stable so existing subscriptions continue to refresh. To test against another snapshot, set `CATALOG_URL` on the container.
