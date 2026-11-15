---
title: Overview
layout: docs
---

# Amerta Documentation

![Version](https://img.shields.io/github/v/release/n-for-all/amerta?style=flat-square)
![License](https://img.shields.io/github/license/n-for-all/amerta?style=flat-square)
![Stars](https://img.shields.io/github/stars/n-for-all/amerta?style=flat-square)

Welcome to the official technical reference for **Amerta**, the high-performance e-commerce engine built on **Payload CMS** and **Next.js**. 

This documentation covers our modular architecture, API endpoints, and the integration patterns used to drive a modern shopping experience.

---

## 🚀 Quick Navigation

<div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
  <div className="p-4 border rounded-lg hover:bg-fd-accent transition-colors">
    ### [View Documentation](/documentation)
    Browse the full guide on setup, configuration, and Payload CMS integration.
  </div>
  <div className="p-4 border rounded-lg hover:bg-fd-accent transition-colors">
    ### [Building sites on Amerta](/guides/building-sites.md)
    Create a client site, give it its own theme, override any page, and keep receiving updates.
  </div>
  <div className="p-4 border rounded-lg hover:bg-fd-accent transition-colors">
    ### [GitHub Repository](https://github.com/n-for-all/amerta)
    Access the source code, contribute, or report issues directly on GitHub.
  </div>
</div>

---

## 🏗 Modular Architecture

Amerta is organized into specialized modules to ensure a clean separation between the store logic and the customer experience.



### ﹙customer﹚
Handles the entire user lifecycle, including:
* **Authentication:** Secure login/register flows.
* **Profile Management:** Address books and user preferences.
* **Orders:** Real-time tracking and purchase history.

### ﹙ecommerce﹚
The engine driving the sales funnel:
* **Cart Logic:** Persistent server-side and client-side cart synchronization.
* **Checkout:** Multi-step secure payment processing.
* **Products:** Dynamic routing for Payload-managed collections.

### ﹙admin﹚
Extensions for the Payload CMS dashboard:
* Custom UI components for store managers.
* Advanced SEO and metadata controls.
* Webhook configurations for inventory sync.

---

## 🛠 Developer Setup

To start building with the Amerta template, use our CLI to clone the latest stable build:

```bash
npx create-amerta-app@latest