# Good Touch Steels website (React + Vite + Tailwind + React Router)

    npm install
    cp .env.example .env     # add your EmailJS keys
    npm run dev              # local preview
    npm run build            # static site in /dist

Pages: Home, Products, About, Careers, Contact (src/pages).
`public/_redirects` makes page links work on Netlify. On other hosts, set a fallback to index.html.

## EmailJS
1. Create a service and a template at emailjs.com.
2. Template variables: {{subject}}, {{from_name}}, {{from_email}}, {{phone}}, {{role}}, {{message}}. To: sales@gtsteels.com. Reply-To: {{from_email}}.
3. Put the Service ID, Template ID and Public Key in `.env`. Optionally add a second template ID for the Careers form.

## Content
Products, process steps, clients and job openings are in `src/data.js`. The job openings are examples: edit them to match your real vacancies. Photos were extracted from your PDF into `public/img`; replace them with higher-resolution originals if you have them.
