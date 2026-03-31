const express = require('express');
const path = require('path');
const nodemailer = require('nodemailer');
const app = express();
const port = 3080;
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));




app.use(express.static('public'));
app.use(express.urlencoded({extended : true}))
// Home Route (only once)
app.get('/', (req, res) => {
  res.render('index', {
    pageTitle: "SnowPro | Professional Snow Removal"
  });
});
app.get('/About', (req, res) => {
  res.render('About', {
    pageTitle: "About Us | SnowPro"
  });
});
app.get('/services', (req, res) => {
  res.render('services', {
    pageTitle: "Our Services | SnowPro"
  });
});
// Contact route with success message fix
app.get('/contact', (req, res) => {
  const success = req.query.success === 'true';
  res.render('contact', {
    pageTitle: "Contact Us | SnowPro",
    message: success 
      ? "✅ Your message has been sent successfully! We will contact you within 24 hours." 
      : null,
    error: null
  });
});

// Handle contact form submission with redirect
app.post('/contact', (req, res) => {
  const { name, email, phone, service, message } = req.body;
  
  // Save to database or send email here
  console.log('🆕 New contact message:', { name, email, phone, service, message });
  
  // Redirect back with success parameter
  res.redirect('/contact?success=true');
});
// 🆕 Display quote page
app.get('/quote', (req, res) => {
  res.render('quote', {
    pageTitle: "Get Quote | SnowPro",
    message: null,
    error: null
  });
});
// 🆕 Handle quote form submission
app.post('/quote', (req, res) => {
  const { name, phone, propertyType, size, address, service } = req.body;
  // In production: save to CRM, send email, etc.
  console.log('🆕 New quote request:', { name, phone, propertyType, size, address, service });
  res.render('quote', {
    pageTitle: "Get Quote | SnowPro",
    message: "Thank you! We'll call you today with your custom quote.",
    error: null
  });
});
// 🆕 Learn More Page route
app.get('/learn-more', (req, res) => {
  res.render('learn-more', {
    pageTitle: "How We Work | SnowPro"
  });
});
// 🆕 Know More Page ke liye Dynamic Route
app.get('/know-more/:slug', (req, res) => {
  
  // Sabhi services ka data yahan hai
  const servicesData = {
    'driveway': {
      title: "Driveway Plowing",
      price: "Shuru $45 per visit",
      desc: "Hum har bar snow ke baad aapki driveway ko subah 7 baje se pehle clear karte hain. Safe plow jo aapke driveway ko nuksan na pahunchaye.",
      list: ["Subah 7 baje tak", "Lawn protection", "Garage doors ke paas"]
    },
    'commercial': {
      title: "Parking Lot Clearing",
      price: "Custom Quote Milaega",
      desc: "Commercial properties aur offices ke liye 24/7 priority service. Business shuru hone se pehle parking lot ready hota hai.",
      list: ["24/7 Support", "ADA compliant paths", "Daily reports"]
    },
    'sidewalk': {
      title: "Sidewalk Shoveling",
      price: "Shuru $25 per visit",
      desc: "Walkways aur stairs ko manually shovel karke saaf karte hain. Heavy machine se damage risk nahi hota.",
      list: ["Hand shoveling", "Stairs included", "Safe for seniors"]
    },
    'ice': {
      title: "Ice Management",
      price: "Shuru $15 per visit",
      desc: "Pet friendly salt aur ice melt products ka use karte hain. Concrete aur pavers safe rehte hain.",
      list: ["Pet safe salt", "Concrete safe", "No over-application"]
    }
  };

  const serviceKey = req.params.slug;
  const service = servicesData[serviceKey];

  // Agar link galat ho to home page par le jaao
  if (!service) return res.redirect('/');

  res.render('service-detail', {
    pageTitle: service.title,
    service: service
  });
});
app.listen(port, () => {
  console.log(`✅ App running at http://localhost:${port}`);
});