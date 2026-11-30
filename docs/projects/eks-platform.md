---
sidebar_position: 1
title: Enterprise EKS & IPv6 Platform
---

# Greenfield Amazon EKS Platform & IPv6 Architecture

:::info Context & Role
**Organization:** S&P Global Ratings | **Role:** Senior Cloud Engineer
:::

## Architectural Challenge
Migrating legacy monolithic and containerized workloads onto Kubernetes at enterprise scale often hits two major bottlenecks: **IPv4 address exhaustion** in shared corporate VPCs and **compute over-provisioning** caused by static managed node groups.

## Solution & Implementation

### 1. IPv6-First Cluster Networking
* Designed EKS clusters utilizing **IPv6 pod and service CIDR blocks** to overcome RFC1918 IPv4 exhaustion across large enterprise networks.
* Configured egress-only internet gateways and dual-stack load balancing so legacy IPv4 clients seamlessly communicate with IPv6-native pods.

### 2. Intelligent Compute with Karpenter & EKS Auto Mode
* Replaced rigid EC2 Auto Scaling Groups with **Karpenter** and **EKS Auto Mode** to dynamically provision right-sized instances based on real-time pending pod resource requests.
* Configured consolidation policies (`WhenEmptyOrUnderutilized`) and disruption budgets to continuously bin-pack workloads onto Spot and On-Demand capacity without impacting SLA availability.

### 3. Production Hardening & Observability
* Standardized cluster observability using **Prometheus** metrics pipelines and centralized log forwarding to **Splunk** for rapid incident detection.
* Enforced least-privilege pod permissions using IAM Roles for Service Accounts (IRSA) / EKS Pod Identity.

## Key Outcomes
* Eliminated IP address bottlenecks for high-density microservices environments.
* Reduced node provisioning latency and improved overall cluster compute utilization.
* Enabled seamless, zero-downtime onboarding for multiple internal application teams.
