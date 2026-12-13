# Ticket contract

```markdown
# HL-YYYYMMDD-NN

- created: <UTC>
- expires: <UTC>
- network: <mainnet or testnet>
- account: <full user or subaccount address>
- account mode: <observed value and source>
- DEX and market: <wire name, display name, asset ID>
- action: <one wire action type and variant>
- authority class: <trading, fund-moving, authority-changing, deployer or validator>
- signer required: <API wallet or account owner, and why>

## Evidence
- metadata: <request, time, precision, margin table>
- prices: <mid, mark, oracle, time>
- book: <side, size, VWAP, impact, visible reach, time>
- account: <equity, free margin, positions, orders, time>
- fees and limits: <effective rates, action budget, time>

## Risk
Order tickets fill every line. Other actions mark sizing lines not applicable and state the balance, lock-up, permission or mode effect instead.
- user limit version: <id>
- risk budget: <USD and percent>
- nominal stop distance: <value>
- stressed stop fill: <value and slippage basis>
- entry and exit fees: <rates and USD>
- size: <raw, rounded down, decimals>
- notional and margin: <USD, leverage, tier>
- total open risk after: <USD and percent>
- protection after: <exact trigger plan>
- gates: PASS | REJECT with reason

## Action
- every wire field, with full addresses and units
- for orders: side, size, limit, time in force, reduce-only, trigger and executable bound, grouping and every leg
- identity: client order ID per order leg, or the `twapId`, `oid`, nonce or ledger entry used to reconcile
- user-supplied terms, for fund-moving and authority-changing actions
- expiresAfter, if supported; otherwise the nonce deadline
- expected response classes and verification reads

## Recovery
- reconciliation reads
- partial-fill path
- unknown-result deadline and stop condition
- orphan cleanup path

## Authorization state
Unsigned; no execution requested or authorized by this document.
Execution, when explicitly requested, requires approval for this exact ticket ID through the execution workflow.
```

Hash or otherwise freeze the action section before approval. Any material edit requires a new risk sign-off, identifier or revision, and approval.
