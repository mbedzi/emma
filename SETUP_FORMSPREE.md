# Setting Up Formspree for Email Notifications

The contact form is configured to use **Formspree**, a free service that allows static websites (like GitHub Pages) to send emails.

## Quick Setup (5 minutes)

1. **Sign up for Formspree** (free):
   - Go to https://formspree.io/
   - Click "Sign Up" and create a free account
   - Free plan includes 50 submissions per month

2. **Create a new form**:
   - After logging in, click "New Form"
   - Give it a name like "Emma Construction Contact Form"
   - Copy the form endpoint URL (looks like: `https://formspree.io/f/xxxxxxxxxx`)

3. **Update the form in your website**:
   - Open `index.html`
   - Find the contact form (around line 249)
   - Replace `YOUR_FORM_ID` in this line:
     ```html
     <form class="contact-form" id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
     ```
   - Replace it with your actual Formspree endpoint URL

4. **Configure email notifications**:
   - In your Formspree dashboard, go to your form settings
   - Add your email address to receive notifications
   - You can customize the email subject and format

5. **Test it**:
   - Deploy your website
   - Submit a test form
   - Check your email inbox!

## How It Works

When someone fills out the contact form:
1. The form data is sent to Formspree's servers
2. Formspree validates the submission
3. You receive an email with all the form details
4. The user sees a success message

## Form Fields Being Sent

The form sends:
- **Name** (required)
- **Email** (required) - also used as reply-to
- **Phone** (optional)
- **Suburb** (optional)
- **Project Details** (required)
- **Subject**: "New Quote Request - Emma Construction"

## Alternative Options

If you prefer not to use Formspree, other options include:
- **Netlify Forms** (if hosting on Netlify)
- **EmailJS** (free tier available)
- **Google Forms** (with some customization)
- **Custom backend** (requires server hosting)

## Troubleshooting

- **Form not sending?** Check that you've replaced `YOUR_FORM_ID` with your actual Formspree endpoint
- **Not receiving emails?** Check your Formspree dashboard for submissions and verify your email in settings
- **Spam issues?** Formspree includes spam protection, but you can enable additional filters in settings

