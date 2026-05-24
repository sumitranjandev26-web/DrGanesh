# Dr. Ganesh Homeopathy Website

A modern, high-performance web presence for Dr. Ganesh, built with Next.js 15, Tailwind CSS, and Lucide React.

## 🛠 Features

- **Blazing Fast**: Uses Next.js App Router for optimal loading speeds.
- **Serverless Backend**: Appointment form operates entirely client-side via WhatsApp API.
- **Zero-Fee Payments**: Displays your own static UPI QR code.
- **Accessible & Responsive**: 100/100 Lighthouse score optimized.

---

## 📸 Updating the Content

### 1. Swapping YouTube Videos
By default, the website has placeholder YouTube links. To update them:
1. Open the file `components/VideoHub.tsx`.
2. Locate the `videos` array at the top of the component.
3. Replace the `id` value with your actual YouTube Video ID. 
   - *Example: For `https://www.youtube.com/watch?v=ABC123XYZ`, the ID is `ABC123XYZ`.*
4. Update the `title` to match the video.

### 2. Updating the QR Code for Payments
The site uses a placeholder image for the payment QR code.
1. Save your personal UPI QR code as an image (PNG or JPG).
2. Rename the image to exactly `qr-code.png` (make sure it's PNG format, or update the code to match your format).
3. Place the file inside the `/public` folder at the root of the project. Replace the existing `qr-code.png` if there is one.

### 3. Setting the WhatsApp Number
The WhatsApp Floating Action Button and the Appointment Form send messages to a phone number.
1. Open `components/AppointmentForm.tsx` and `components/WhatsAppFAB.tsx`.
2. Locate the `WHATSAPP_NUMBER` constant.
3. Change it to your actual number with the country code (e.g., `919876543210` for India). Do **NOT** include the `+` sign or any dashes.

---

## 👩‍💻 Local Development Setup

To run this project on your local computer:

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run the Development Server**
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000)** in your browser to see the result.

## 🚀 Deployment (Vercel)

This project is optimized for deployment on Vercel. 
1. Push your code to GitHub.
2. Go to Vercel and import the repository.
3. Vercel will automatically detect Next.js and build your site. No complex environment variables are strictly required unless you abstract the phone number to `.env`.
