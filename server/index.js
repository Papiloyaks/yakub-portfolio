import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import { sanitizeBody } from './middleware/sanitize.js'
import { connectDB } from './db.js'
import Contact from './models/Contact.js'
import { transporter, verifyMailer } from './mailer.js'
import { escapeHtml, validateContactInput } from './utils.js'
import { requireAdminKey } from './middleware/auth.js'

const app = express()
const PORT = process.env.PORT || 5000
const ALLOWED_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173'

// Trust the first proxy hop (needed on hosts like Render/Railway so rate-limiting
// and req.ip see the real client IP instead of the proxy's)
app.set('trust proxy', 1)

app.use(helmet())
app.use(cors({ origin: ALLOWED_ORIGIN }))
app.use(express.json({ limit: '20kb' }))
app.use(sanitizeBody) // strips $ and . from request data to block NoSQL injection

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: 'Too many messages sent. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
})

const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, email, message, type } = req.body ?? {}

  const errors = validateContactInput({ name, email, message })
  if (errors.length) {
    return res.status(400).json({ error: errors[0], errors })
  }

  const safeName = escapeHtml(name.trim())
  const safeEmail = escapeHtml(email.trim())
  const safeMessage = escapeHtml(message.trim()).replace(/\n/g, '<br />')

  try {
    await Contact.create({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      type: ['general', 'hire', 'course'].includes(type) ? type : 'general',
      ip: req.ip,
    })

    await transporter.sendMail({
      from: `"Portfolio Contact Form" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: email.trim(),
      subject: `New portfolio message from ${name.trim()}`,
      html: `
        <div style="font-family: sans-serif; font-size: 15px; color: #14181F;">
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Type:</strong> ${escapeHtml(type || 'general')}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${safeMessage}</p>
        </div>
      `,
    })

    await transporter.sendMail({
      from: `"Yakub Yusuf" <${process.env.GMAIL_USER}>`,
      to: email.trim(),
      subject: 'Thanks for reaching out',
      html: `
        <div style="font-family: sans-serif; font-size: 15px; color: #14181F;">
          <p>Hi ${safeName},</p>
          <p>Thanks for your message — I've received it and usually reply within a day.</p>
          <p>For reference, here's what you sent:</p>
          <p style="white-space: pre-wrap; color: #5C6270;">${safeMessage}</p>
          <p>— Yakub</p>
        </div>
      `,
    })

    res.status(200).json({ success: true })
  } catch (err) {
    console.error('Contact submission failed:', err.message)
    res.status(500).json({ error: 'Failed to send message. Please try again shortly.' })
  }
})

// Protected — only accessible with the correct x-admin-key header
app.get('/api/contact', adminLimiter, requireAdminKey, async (req, res) => {
  const submissions = await Contact.find().sort({ createdAt: -1 }).limit(100)
  res.json(submissions)
})

app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`)
  await connectDB()
  await verifyMailer()
})