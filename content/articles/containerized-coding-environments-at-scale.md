---
title: "Containerized Coding Environments at Scale"
excerpt: "Deploying isolated, disposable cloud coding environments for thousands of learners using Kubernetes."
date: "2025-10-27"
tag: "DevOps"
---

A browser-based coding environment removes the hardest part of many programming courses: installation. It also means running code written by strangers on your own infrastructure. Kubernetes can handle that, provided isolation is designed in from the start.

## One learner, one disposable pod

Give each session its own pod and treat it as temporary. When a learner breaks something, replace the pod instead of repairing it. Anything worth keeping, such as their files, belongs in storage outside the container.

## Lock the container down

The defaults are too permissive for untrusted code. A reasonable baseline:

```yaml
spec:
  automountServiceAccountToken: false
  containers:
    - name: workspace
      image: registry.example.com/workspace:1.0.0
      securityContext:
        runAsNonRoot: true
        allowPrivilegeEscalation: false
        capabilities:
          drop: ["ALL"]
      resources:
        requests: { cpu: 250m, memory: 256Mi }
        limits: { cpu: "1", memory: 1Gi }
```

Disabling the service account token matters because learner code has no reason to talk to the Kubernetes API. The limits stop one infinite loop from slowing down everyone else on the node.

Containers still share the host kernel. For stronger separation, consider a sandboxed runtime such as gVisor.

## Restrict the network

By default, pods can reach each other. Start with a network policy that denies everything, then allow only what lessons need, such as a package mirror. Check that your cluster's network plugin enforces policies, because some ignore them.

## Make startup feel instant

Classes begin at a fixed time, so demand arrives all at once.

- Keep images small and pre-pull them onto nodes.
- Hold a small pool of warm pods ready to assign.
- Scale nodes up before a scheduled class, not in response to it.

## Clean up automatically

Idle environments are where the money goes. Track the last activity, shut sessions down after a timeout, and save the learner's work first.

## Takeaway

Treat every environment as untrusted and disposable. Isolation, predictable cost, and easy recovery all follow from those two assumptions.
