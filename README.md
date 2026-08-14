# EduSwap

> A full-stack campus marketplace built for VIT students to securely buy, sell, and exchange books, notes, electronics, stationery, and other campus essentials.

🌐 **Live Demo:** https://eduswap900.netlify.app/

---

## Overview

EduSwap is a full-stack student marketplace designed to make campus buying and selling more structured and trustworthy.

Instead of relying on scattered WhatsApp groups or informal messages, students can create verified accounts, publish listings, search and filter products, save items, contact sellers, report inappropriate listings, and manage their marketplace activity from one application.

The project was developed as an end-to-end web application covering the complete flow from the frontend interface to backend APIs, authentication, authorization, and database persistence.

---

## Tech Stack

### Frontend
- React.js
- JavaScript
- Tailwind CSS
- React Router
- Axios

### Backend
- Python
- FastAPI
- REST APIs
- Pydantic
- JWT Authentication
- bcrypt

### Database
- MongoDB
- Motor asynchronous MongoDB driver

### Other
- OTP-based email verification
- CORS
- Environment-based configuration

---

## System Architecture

```text
                        ┌─────────────────────┐
                        │        User         │
                        └──────────┬──────────┘
                                   │
                                   ▼
                        ┌─────────────────────┐
                        │   React Frontend    │
                        │   + Tailwind CSS    │
                        └──────────┬──────────┘
                                   │
                              HTTP / REST
                                   │
                                   ▼
                        ┌─────────────────────┐
                        │   FastAPI Backend   │
                        └──────────┬──────────┘
                                   │
                   ┌───────────────┼────────────────┐
                   │               │                │
                   ▼               ▼                ▼
             Authentication   Business Logic   Authorization
              JWT + bcrypt       REST APIs      User / Admin
                   │               │                │
                   └───────────────┼────────────────┘
                                   │
                                   ▼
                        ┌─────────────────────┐
                        │       MongoDB       │
                        └─────────────────────┘
