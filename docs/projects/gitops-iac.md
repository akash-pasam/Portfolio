---
sidebar_position: 2
title: Multi-Account IaC & GitOps
---

# Multi-Account AWS Provisioning & GitOps Delivery

:::info Context & Role
**Organization:** S&P Global Ratings | **Role:** Senior Cloud Engineer
:::

## Overview
To prevent configuration drift and eliminate manual console operations during large-scale cloud migrations, I contributed to an end-to-end Infrastructure-as-Code and GitOps automation framework.

## Technical Stack
* **Infrastructure Provisioning:** Terraform, Terragrunt, AWS CloudFormation
* **Continuous Delivery & Control Plane:** Flux CD, Crossplane
* **Scripting & Validation:** Python 3, Bash/Shell

## Architecture Highlights

### DRY Infrastructure with Terragrunt
* Developed modular **Terragrunt** wrappers around core Terraform modules to standardize AWS account baselines (networking, IAM roles, security guardrails, and EKS control planes).
* Enforced environment parity across `dev`, `staging`, and `prod` accounts while keeping state management isolated and auditable.

### Declarative GitOps with Flux CD & Crossplane
* Implemented **Flux CD** controllers inside EKS clusters to continuously reconcile cluster add-ons and application manifests directly from Git repositories.
* Utilized **Crossplane** to expose self-service cloud infrastructure primitives through Kubernetes APIs, empowering developers to request cloud resources declaratively.
* Supported automated data migration workflows across platforms to ensure consistency during cutovers from legacy systems.
