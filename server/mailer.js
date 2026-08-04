import nodemailer from 'nodemailer'

export const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  family: 4, // force IPv4 — fixes ECONNREFUSED on networks with broken IPv6 routing to Google
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

export async function verifyMailer() {
  try {
    await transporter.verify()
    console.log('✓ Gmail transporter ready')
  } catch (err) {
    console.error('✗ Gmail transporter failed to verify:', err.message)
  }
}