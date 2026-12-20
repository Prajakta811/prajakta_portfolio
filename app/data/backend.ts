// Backend content for the home page and the Trexo Edge page.

// How one payout moves through the system.
export const payoutFlow = [
  { step: "01", title: "User sends a payout", text: "The React app posts the transfer and shows it as processing straight away.", tech: "React · TanStack Query" },
  { step: "02", title: "API checks the request", text: "Auth, request validation and business rules run before anything touches money.", tech: "Node.js · Fastify" },
  { step: "03", title: "Saved as PENDING", text: "The transaction is written first, so there's always a record of what was attempted.", tech: "PostgreSQL · Prisma" },
  { step: "04", title: "Sent to the bank", text: "The payout goes out to the bank's API. The final answer usually comes back later.", tech: "Payment integration" },
  { step: "05", title: "Bank calls back", text: "The callback is matched to the right transaction and its status is updated.", tech: "Callbacks" },
  { step: "06", title: "Merchant is notified", text: "A queued job tells the merchant's server, and retries if their server is down.", tech: "Redis · BullMQ" },
];

export const backendAreas = [
  {
    title: "REST APIs",
    tech: "Node.js · Fastify",
    text: "Routes for transaction lookup and reporting, with request validation, authenticated access and pagination, shaped around what the screens actually need.",
  },
  {
    title: "Financial data & SQL",
    tech: "PostgreSQL · Prisma",
    text: "Payin and payout records, report filters, and SQL aggregation that combines transaction sources into payout totals, amount-slab summaries and payment-mode reports.",
  },
  {
    title: "Payment callbacks",
    tech: "Integrations · Debugging",
    text: "Bank callback handling: working out which transaction a callback belongs to, updating its status, and tracing failures through payloads, service logic and DB records.",
  },
  {
    title: "Queues & webhooks",
    tech: "Redis · BullMQ",
    text: "Queue-based webhook delivery to merchants: worker processing, job states, and visibility into whether each delivery went through.",
  },
];

// Simplified examples written for this portfolio (not company code).
export const codeSamples = [
  {
    label: "Fastify route",
    file: "routes/transactions.ts",
    note: "A paginated, filtered transaction list. Fastify validates the query string against the schema before the handler runs.",
    code: `app.get("/transactions", {
  preHandler: [app.authenticate],
  schema: {
    querystring: {
      type: "object",
      properties: {
        page:   { type: "integer", minimum: 1, default: 1 },
        limit:  { type: "integer", maximum: 100, default: 25 },
        status: { enum: ["PENDING", "SUCCESS", "FAILED"] },
        from:   { type: "string", format: "date" },
        to:     { type: "string", format: "date" },
      },
    },
  },
}, async (req) => {
  const { page, limit, status, from, to } = req.query as TxQuery;

  const where = {
    merchantId: req.user.merchantId,
    ...(status && { status }),
    ...(from && to && { createdAt: { gte: new Date(from), lte: new Date(to) } }),
  };

  const [rows, total] = await prisma.$transaction([
    prisma.transaction.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.transaction.count({ where }),
  ]);

  return { rows, total, page, pages: Math.ceil(total / limit) };
});`,
  },
  {
    label: "SQL report",
    file: "reports/amountSlabs.ts",
    note: "Payins and payouts live in different tables. UNION ALL puts them together, then one query groups them into amount slabs.",
    code: `const slabs = await prisma.$queryRaw<SlabRow[]>\`
  WITH all_txns AS (
    SELECT amount, status, 'PAYIN' AS type FROM payins
     WHERE merchant_id = \${merchantId} AND created_at BETWEEN \${from} AND \${to}
    UNION ALL
    SELECT amount, status, 'PAYOUT' AS type FROM payouts
     WHERE merchant_id = \${merchantId} AND created_at BETWEEN \${from} AND \${to}
  )
  SELECT
    type,
    CASE
      WHEN amount <= 1000   THEN '0 - 1K'
      WHEN amount <= 10000  THEN '1K - 10K'
      WHEN amount <= 100000 THEN '10K - 1L'
      ELSE '1L+'
    END                                           AS slab,
    COUNT(*)                                      AS count,
    SUM(amount) FILTER (WHERE status = 'SUCCESS') AS success_amount
  FROM all_txns
  GROUP BY type, slab
  ORDER BY type, MIN(amount);
\`;`,
  },
  {
    label: "Bank callback",
    file: "callbacks/payout.ts",
    note: "Banks can send a callback late, or more than once. Only a pending transaction gets updated, and the merchant webhook is queued after that.",
    code: `app.post("/callbacks/payout", async (req, reply) => {
  const body = req.body as BankCallback;
  req.log.info({ ref: body.referenceId }, "payout callback received");

  const txn = await prisma.transaction.findUnique({
    where: { referenceId: body.referenceId },
  });

  if (!txn) {
    req.log.warn({ ref: body.referenceId }, "no matching transaction");
    return reply.code(404).send();
  }

  // Already final? Then this is a repeat callback, so change nothing.
  if (txn.status !== "PENDING") return reply.send({ ok: true });

  const updated = await prisma.transaction.update({
    where: { id: txn.id },
    data: {
      status: body.success ? "SUCCESS" : "FAILED",
      utr: body.utr,
      bankResponse: body,
    },
  });

  await webhookQueue.add("payout.updated", { transactionId: updated.id });
  return reply.send({ ok: true });
});`,
  },
  {
    label: "BullMQ worker",
    file: "workers/webhooks.ts",
    note: "The worker posts to the merchant's URL. If that fails, BullMQ retries with a growing delay, and every attempt is saved so support can see what happened.",
    code: `export const webhookQueue = new Queue("webhooks", {
  connection: redis,
  defaultJobOptions: {
    attempts: 5,
    backoff: { type: "exponential", delay: 10_000 },
  },
});

new Worker("webhooks", async (job) => {
  const txn = await prisma.transaction.findUniqueOrThrow({
    where: { id: job.data.transactionId },
    include: { merchant: true },
  });

  const res = await fetch(txn.merchant.webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: txn.id, status: txn.status, utr: txn.utr }),
  });

  await prisma.webhookLog.create({
    data: { transactionId: txn.id, attempt: job.attemptsMade + 1, httpStatus: res.status },
  });

  // Throwing makes BullMQ schedule the next retry.
  if (!res.ok) throw new Error(\`Merchant responded \${res.status}\`);
}, { connection: redis });`,
  },
];
