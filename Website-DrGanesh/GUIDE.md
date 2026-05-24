# 🩺 Project Guide: Dr. Ganesh Homeopathy Website

This document explains the technical architecture generated for **DrGanesh** and how to get it live on the web.

## 🏗️ What the Code is Doing
1.  **Next.js App Router:** Unlike older websites, this uses "Server Components" by default, making the site load almost instantly for patients on slow mobile connections.
2.  **WhatsApp Bridge:** Instead of a complex database, the Appointment Form uses a `window.open` command with a formatted string: 
    `https://wa.me/[DoctorNumber]?text=New%20Appointment%3A%20[Name]`
    This ensures the doctor gets a notification directly on his phone without needing to check an admin panel.
3.  **Static QR Display:** We avoid "Payment Gateways" (which take a 2-3% cut) by displaying a standard QR code image. This keeps it simple and free for your uncle.
4.  **Tailwind CSS:** We are using a mobile-first utility-first CSS approach to ensure the site looks perfect on every screen size.

---

## 🚀 Hosting Instructions (Vercel)

Vercel is the best platform for Next.js and it integrates directly with your GitHub repo.

### Step 1: Connect your Repo
1.  Log in to [Vercel](https://vercel.com).
2.  Select **"Import Project"**.
3.  Connect your GitHub account and select the `DrGanesh` repository.

### Step 2: Configure Environment (Optional)
If the agent creates an `.env` file for the WhatsApp number:
- Go to **Project Settings** > **Environment Variables** in Vercel.
- Add `NEXT_PUBLIC_WHATSAPP_NUMBER` and set the value to your uncle's phone number (with country code).

### Step 3: Deploy
- Click **Deploy**. Vercel will build the site and provide a production URL (e.g., `dr-ganesh.vercel.app`).

---

## 🛠️ How to Update Content
- **To change the Bio:** Edit `app/page.tsx`.
- **To update YouTube videos:** Edit `components/VideoSection.tsx` and replace the video IDs.
- **To update the QR Code:** Save your uncle's QR image as `public/qr-code.png`. The code is set to look for that specific filename.

---

## 💡 Troubleshooting
- **Images not showing:** Ensure your images are inside the `/public` folder.
- **WhatsApp not opening:** Ensure the phone number starts with the country code (e.g., 91 for India) and has no "+" or "-" symbols.