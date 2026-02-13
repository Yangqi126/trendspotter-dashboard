# ⚡ NeuralTrend Console — Multi-Source AI Trend Dashboard

🔗 **Live Dashboard:** https://ai-trendpulse.lovable.app  
💻 **GitHub Repository:** https://github.com/Yangqi126/trendspotter-dashboard  

---

## 📌 Project Overview

NeuralTrend Console is a web-based AI trend monitoring dashboard that aggregates content from multiple public APIs into a unified, searchable interface. The goal of this project is to help tech communicators, PR professionals, and startup founders track emerging AI conversations and news without switching between platforms.

By combining structured journalism from NewsAPI with developer-driven discussions from Hacker News, NeuralTrend Console provides both mainstream media insight and early innovation signals in one place.

---

## 🧠 Product Brief

NeuralTrend Console solves the problem of fragmented information across AI media ecosystems. Professionals in communications and digital strategy often monitor multiple sources simultaneously, which creates workflow inefficiencies and slows down research.

The primary target users are **AI communications specialists, startup founders, and content strategists** who need quick visibility into emerging technology narratives. Instead of manually browsing different websites, users can search, filter, and explore aggregated content through a single dashboard interface.

The workflow improvement comes from reducing context switching. NeuralTrend Console combines editorial news coverage with grassroots developer discussions, giving users a broader perspective on AI trends.

Unlike traditional news aggregators, this dashboard focuses on multi-source intelligence, presenting a hybrid feed that reflects both industry reporting and community innovation.

---

## 👩‍💻 User Stories

- As a tech PR professional, I want to monitor AI news and developer discussions together so that I can understand industry sentiment faster.
- As a startup founder, I want to sort content by popularity so that I can identify emerging technologies early.
- As a content strategist, I want to search across multiple sources so that I can generate new content ideas efficiently.
- As a researcher, I want clear source attribution so that I know where each insight originates.

---

## 🔌 APIs Used

### 📰 NewsAPI  
https://newsapi.org  
**Data:** AI-related news headlines, sources, dates, descriptions  
**Why:** Reliable structured journalism data  
**Limitations:** Rate limits on free tier

### 💬 Hacker News API  
https://github.com/HackerNews/API  
**Data:** Developer discussions and trending tech posts  
**Why:** Captures early-stage innovation signals  
**Limitations:** Less structured metadata

---

## ⚙️ Tech Stack

- Lovable (Low-code app builder)
- React + Vite
- Tailwind CSS
- Edge Functions for secure API calls
- NewsAPI + HackerNews API
- Deployment via Lovable Hosting

---

## 📊 Success Metrics

- Number of searches per session
- Time spent interacting with dashboard
- Frequency of refresh usage

---

## 🔍 Reflection

Working with multiple APIs highlighted the complexity of normalizing different data structures into a single interface. NewsAPI returns structured editorial content, while Hacker News provides community-driven posts with different metadata formats. Mapping these responses into a unified layout required careful design decisions.

A key takeaway was the importance of secure API integration using server-side functions to protect API keys. In a future version, I would integrate Reddit’s technology communities and add a bookmarking feature to personalize the dashboard experience.

---

## 🖥️ Features

✅ Multi-source AI trend aggregation  
✅ Search across content feeds  
✅ Sorting by newest and most popular  
✅ Secure API integration  
✅ Responsive dashboard UI  

---

## 👤 Author

Yangqi Liu  
Newhouse School — Digital Media & Communications
