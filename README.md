# Cloud Catalog

## Port 8080 vs Vercel

Locally, the server reads process.env.PORT, finds nothing, and falls back to port 8080, so the app opens at http://localhost:8080. We control the port, run a long-lived process with app.listen, and stop it. On Vercel, there is no fixed port. The platform runs the app as a serverless function and injects its own PORT or handles routing internally through its edge network, so hardcoding 8080 would fail. Vercel exports the Express app instead of keeping a listener open, and each request spins up the function. The expression process.env.PORT || 8080 therefore works unchanged in both environments.
