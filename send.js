import 'dotenv/config';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const contacts = [
  {
    email: 'deeptanshukhandelwal1@gmail.com',
    name: 'Tosh',
    subject: 'Quick note on Anakin pricing intelligence platform',
    body: '<p>Hi Tosh,</p><p>Your transition from strategy consulting at PwC to building operations at a fast-moving YC company like Anakin really stood out to me.</p><p>Anakin is a YC-backed competitive pricing intelligence platform that gives eCommerce brands like Walmart and Flipkart real-time data on competitor pricing, assortments, and availability so they can make faster, smarter pricing decisions without building the data infrastructure themselves.</p><p>Happy to connect and learn more about what you are building.</p><p>Best,<br/>Deeptanshu</p>'
  },
  {
    email: 'deeptanshukhandelwal1@gmail.com',
    name: 'Viral',
    subject: 'Loved what Anakin is building - quick note',
    body: '<p>Hi Viral,</p><p>Having spent time at SenseHawk and now leading sales at Anakin, you have seen firsthand what it takes to sell a data-heavy, technically complex product to enterprise buyers.</p><p>Anakin is a YC-backed competitive pricing intelligence platform helping global brands like Flipkart and Uber stay ahead of market moves without building their own scraping and analytics infrastructure. SOC 2 certified, 15+ enterprise clients, 20+ countries.</p><p>Would love to connect and hear more about where you are taking the sales motion.</p><p>Best,<br/>Deeptanshu</p>'
  },
  {
    email: 'deeptanshukhandelwal1@gmail.com',
    name: 'Viral',
    subject: 'Reaching out - Anakin pricing intelligence work',
    body: '<p>Hi Viral,</p><p>Came across your work at SenseHawk and what you are now building at Anakin - really interesting trajectory.</p><p>Anakin is a YC-backed pricing intelligence platform tracking competitor pricing and product data in real time across 100M+ SKUs, helping enterprise eCommerce brands respond to market changes faster. SOC 2 certified and trusted by some of the biggest names in global eCommerce.</p><p>Would love to connect whenever you have a few minutes.</p><p>Best,<br/>Deeptanshu</p>'
  }
];

for (const contact of contacts) {
  const { data, error } = await resend.emails.send({
    from: 'Deeptanshu <onboarding@resend.dev>',
    to: contact.email,
    subject: contact.subject,
    html: contact.body,
  });

  if (error) {
    console.error('Failed for ' + contact.email + ':', error);
  } else {
    console.log('Sent to ' + contact.email + ' - ID: ' + data.id);
  }

  await new Promise(resolve => setTimeout(resolve, 1000));
}