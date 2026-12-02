# Live sponsor evidence

Run `node interactive.mjs` locally and select **Compare live testnet exit quotes**. The button executes the existing read-only chain adapter in a bounded subprocess. Actual chain 133 quote, not a transaction or market price. Output in raw token units. This route is intentionally absent from the isolated public-preview server.

Run `node --test sponsor-ui.test.mjs` for local rejection cases and `node qa-sponsor-ui.mjs` for actual Chrome/RPC verification. The UI is not a transaction or settlement receipt. Common read-only UI pattern disclosed; independent project logic retained.
