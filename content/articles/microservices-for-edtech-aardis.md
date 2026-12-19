---
title: "Microservices for EdTech: Lessons from Aardis"
excerpt: "Notes on designing a resilient, strictly-scoped microservices architecture for student performance tracking."
date: "2025-12-18"
tag: "Architecture"
---

Aardis brings fragmented student tracking into one dashboard, with Go services, PostgreSQL, and a Vue.js front end. These are the design principles that matter most in a system like that.

## Draw boundaries around ownership

A useful test for a service boundary is to ask who owns the data. Attendance, grading, and identity change for different reasons, so each can own its tables and expose them only through an API.

The warning sign is a shared database. Once two services write to the same table, neither can change its schema alone, and you have a monolith with network calls in it.

## Design for a partial answer

A dashboard combines several services, so sooner or later one of them will be down. Put a time limit on every call:

```go
ctx, cancel := context.WithTimeout(r.Context(), 2*time.Second)
defer cancel()

grades, err := gradesClient.ForStudent(ctx, studentID)
if err != nil {
    // Show the rest of the dashboard and mark grades as unavailable
    view.GradesUnavailable = true
}
```

Say clearly that the data is missing. An empty grade list and a failed request mean very different things to a teacher deciding whether a student needs help.

## Treat student data as sensitive by default

- Check permissions in each service, not only at the gateway.
- Return only the fields the caller needs.
- Keep names and grades out of logs; record IDs instead.
- Keep an audit trail of who viewed or changed a record.

## Know what it costs

Microservices add deployments, network failures, and harder debugging. For a small team, a well-structured monolith is often the better start, and clear module boundaries make it possible to split later.

## Takeaway

Strict scope is what makes the architecture worth its cost: one owner per piece of data, explicit failure states, and access checks everywhere.
