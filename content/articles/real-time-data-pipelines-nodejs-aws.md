---
title: "Building Real-Time Data Pipelines with Node.js and AWS"
excerpt: "A practical look at architecting event-driven systems that keep laboratory equipment in sync across remote APIs."
date: "2026-03-12"
tag: "Engineering"
---

Laboratory equipment rarely speaks one language. One instrument pushes readings over HTTP, another has to be polled, and a third goes quiet for an hour before sending everything at once. An event-driven pipeline lets you absorb those differences at the edge instead of spreading them through the whole system.

## Start with one event shape

Before choosing any AWS service, agree on what an event looks like. Every adapter, whatever device it talks to, should produce the same envelope:

```ts
interface ReadingEvent {
  id: string;         // stable across retries
  deviceId: string;
  recordedAt: string; // when the device took the reading
  receivedAt: string; // when we heard about it
  payload: Record<string, unknown>;
}
```

Keeping `recordedAt` and `receivedAt` separate matters. Devices go offline and catch up later, and without both timestamps a late reading looks the same as a new one.

## Put a queue between ingestion and processing

The ingestion endpoint should validate the event, put it on a queue, and return. Nothing else. With Amazon SQS in the middle, a slow database no longer causes dropped readings: messages wait until the consumers catch up.

## Assume every message arrives twice

Standard SQS queues deliver **at least once**, so duplicates are normal. Make the write idempotent and they stop mattering:

```sql
INSERT INTO readings (id, device_id, recorded_at, payload)
VALUES ($1, $2, $3, $4)
ON CONFLICT (id) DO NOTHING;
```

This only works if the event ID is created once, at the source, and not regenerated on each retry.

## Plan for the messages that never succeed

Some events will always fail: a malformed payload, or a device nobody registered. Configure a dead-letter queue so they move aside after a few attempts, and set an alarm on its depth. A dead-letter queue nobody watches is just a slower way to lose data.

## What to monitor

- **Age of the oldest message:** the clearest sign that consumers are falling behind.
- **Dead-letter queue depth:** should normally be zero.
- **Time since last event, per device:** catches silent failures that error rates miss.

## Takeaway

The services are interchangeable. The decisions that last are a single event shape, a buffer between stages, idempotent writes, and a visible place for failures to go.
