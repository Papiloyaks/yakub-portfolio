import nodemailer from 'nodemailer'
import dns from 'dns'

export const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
  // Force the DNS lookup itself to only return IPv4 addresses — `family: 4` alone
  // isn't always enough on hosts (like Render) whose containers resolve IPv6 first.
  lookup: (hostname, options, callback) => dns.lookup(hostname, { family: 4 }, callback),
})

export async function verifyMailer() {
  try {
    await transporter.verify()
    console.log('✓ Gmail transporter ready')
  } catch (err) {
    console.error('✗ Gmail transporter failed to verify:', err.message)
  }
}