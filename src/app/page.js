"use client";

import { useState } from "react";
import Image from "next/image";

import {
  Camera,
  Heart,
  Sparkles,
  Images,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  X,
  Menu,
  Mail,
} from "lucide-react";

import Reveal from "./Reveal";

const services = [
  {
    icon: Heart,
    title: "Wedding Photography",
    description:
      "Premier wedding photography in Aruppukkottai, capturing every sacred ritual and emotion of your special day across Virudhunagar District.",
    image: "/images/services/wedding.webp",
    alt: "Best wedding photography in Aruppukkottai by Take Okay Studios",
  },
  {
    icon: Sparkles,
    title: "Pre-Wedding Shoots",
    description:
      "Creative and romantic pre-wedding shoots in Aruppukkottai and scenic locations across Tamil Nadu before your big day.",
    image: "/images/services/prewedding.webp",
    alt: "Romantic pre-wedding shoots in Aruppukkottai by Take Okay Studios",
  },
  {
    icon: Camera,
    title: "Candid Photography",
    description:
      "Authentic candid photography in Aruppukkottai—real moments, genuine emotions, and natural memories crafted to last.",
    image: "/images/services/candid.webp",
    alt: "Candid photography in Aruppukkottai by Take Okay Studios",
  },
  {
    icon: Images,
    title: "Events & Portraits",
    description:
      "Professional events & portraits photography in Aruppukkottai and Virudhunagar District for engagements, receptions, and family milestones.",
    image: "/images/services/events.webp",
    alt: "Events and portraits photography in Aruppukkottai by Take Okay Studios",
  },
];

const reviews = [
  {
    initial: "U",
    name: "Uva",
    details: "Local Guide · 17 reviews · 7 photos",
    date: "2 years ago",
    message:
      "Photographer Jaya Murugan really helped us walk through starting from the package details to album delivery. Was calm and composed in his work. Thanks for the awesome work 🤙",
  },
  {
    initial: "V",
    name: "vignesh",
    details: "3 reviews",
    date: "1 year ago",
    message:
      "Fantastic photographers, they do creative shoots well, personally I experienced the best studio in our home Town Aruppukkottai was TakeOkay studios. 👌 👍",
  },
  {
    initial: "R",
    name: "Raja Raja",
    details: "1 review",
    date: "2 years ago",
    message:
      "I'm so satisfied with my engagement album, nenga than en wedding ku photography pannanum",
  },
];

const GOOGLE_REVIEWS_URL =
  "https://search.google.com/local/writereview?placeid=ChIJzW11RwAxATsR0Vo2QFGLcio";

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    shootType: "Wedding Photography",
    eventDate: "",
    location: "",
    message: "",
  });

  const openEnquiryForm = () => {
    setFormMessage("");
    setIsFormOpen(true);
  };

  const closeEnquiryForm = () => {
    if (isSending) return;
    setIsFormOpen(false);
    setFormMessage("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsSending(true);
    setFormMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send enquiry.");
      }

      setFormMessage("Your enquiry has been sent successfully!");

      setFormData({
        name: "",
        phone: "",
        shootType: "Wedding Photography",
        eventDate: "",
        location: "",
        message: "",
      });
    } catch (error) {
      setFormMessage(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar" aria-label="Main navigation">
        <a href="#" className="logo">
          <Camera size={20} />
          <span>
            TAKE OKAY
            <small>STUDIOS</small>
          </span>
        </a>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#services">Services</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-button"
            onClick={openEnquiryForm}
          >
            Let's Talk
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* MOBILE APP NAV DRAWER */}
      {isMobileMenuOpen && (
        <div className="mobile-nav-drawer">
          <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
          <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)}>Gallery</a>
          <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
          <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)}>Reviews</a>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          <button
            type="button"
            className="mobile-nav-cta"
            onClick={() => {
              setIsMobileMenuOpen(false);
              openEnquiryForm();
            }}
          >
            Let's Talk
          </button>
        </div>
      )}

      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="eyebrow">
            TAKE OKAY STUDIOS · ARUPPUKKOTTAI
          </p>

          <h1>
            Moments
            <br />
            That Last
            <br />
            <em>Forever.</em>
          </h1>

          <p className="hero-description">
            Premier Wedding &amp; Candid Photography in Aruppukkottai and Virudhunagar District.
            <br />
            Every photograph tells a story—let us make yours unforgettable.
          </p>

          <div className="hero-actions">
            <a href="#services" className="gold-button">
              Explore Our Services <ArrowUpRight size={16} />
            </a>

            <a href="#about" className="text-button">
              Discover Our Story
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>EST. WITH PASSION</span>
          <span>CAPTURING LOVE & MEMORIES</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <Reveal direction="left">
          <div className="about-image">
            <Image
              src="/images/wedding/about-wedding.webp"
              alt="Best wedding photography in Aruppukkottai by Take Okay Studios"
              width={900}
              height={600}
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={80}
              priority
              decoding="async"
            />

            <span className="image-caption">
              CAPTURING LOVE · TAKE OKAY STUDIOS
            </span>
          </div>
        </Reveal>

        <Reveal direction="up">
          <div className="about-content">
            <div className="section-label">
              <span></span>
              ABOUT TAKE OKAY
            </div>

            <p className="small-heading">
              EVERY MOMENT DESERVES A STORY
            </p>

            <h2>
              Turning Moments
              <br />
              Into <em>Memories.</em>
            </h2>

            <p className="about-description">
              At Take Okay Studios in Aruppukkottai, we believe every moment is
              worth remembering. Serving couples and families across
              Virudhunagar District, we capture genuine emotions, beautiful
              celebrations, and unforgettable stories through our lens.
            </p>

            <p className="about-description">
              From traditional wedding photography in Aruppukkottai to modern
              candid photography, pre-wedding shoots, and events &amp; portraits,
              our goal is to turn your precious moments into memories you can
              cherish forever.
            </p>

            <a href="#services" className="outline-button">
              DISCOVER OUR SERVICES <ArrowUpRight size={16} />
            </a>

            <p className="about-signature">
              <span>✦</span> CAPTURING STORIES, ONE FRAME AT A TIME
            </p>
          </div>
        </Reveal>
      </section>

      {/* GALLERY */}
      <Reveal direction="up">
        <section className="gallery-section" id="gallery">
          <div className="section-label centered">
            <span></span>
            OUR RECENT WORK
            <span></span>
          </div>

          <h2>
            Beautiful Wedding <em>Stories.</em>
          </h2>

          <p className="gallery-description">
            Every picture holds a beautiful memory—crafted by our wedding and candid photographers in Aruppukkottai.
          </p>

          <div className="gallery-grid">
            <div className="gallery-item">
              <Image
                src="/images/wedding/wedding-1.webp"
                alt="Traditional wedding photography in Aruppukkottai by Take Okay Studios"
                width={700}
                height={900}
                sizes="(max-width: 768px) 100vw, 33vw"
                quality={80}
                loading="eager"
                decoding="async"
              />
              <div className="gallery-overlay">
                <span>01</span>
                <h3>Wedding Moments</h3>
              </div>
            </div>

            <div className="gallery-item">
              <Image
                src="/images/wedding/wedding-2.webp"
                alt="Candid wedding photography in Aruppukkottai by Take Okay Studios"
                width={700}
                height={900}
                sizes="(max-width: 768px) 100vw, 33vw"
                quality={80}
                loading="eager"
                decoding="async"
              />
              <div className="gallery-overlay">
                <span>02</span>
                <h3>Beautiful Emotions</h3>
              </div>
            </div>

            <div className="gallery-item">
              <Image
                src="/images/wedding/wedding-3.webp"
                alt="Wedding couple portrait in Virudhunagar District by Take Okay Studios"
                width={700}
                height={900}
                sizes="(max-width: 768px) 100vw, 33vw"
                quality={80}
                loading="eager"
                decoding="async"
              />
              <div className="gallery-overlay">
                <span>03</span>
                <h3>Forever Memories</h3>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="section-label centered">
          <span></span>
          WHAT WE DO
          <span></span>
        </div>

        <h2>
          Our Creative <em>Services.</em>
        </h2>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div className="service-card" key={service.title}>
                <Image
                  src={service.image}
                  alt={service.alt}
                  width={600}
                  height={400}
                  sizes="(max-width: 768px) 100vw, 25vw"
                  quality={80}
                  loading="eager"
                  decoding="async"
                  className="service-image"
                />

                <Icon size={30} className="service-icon" />

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <button
                  type="button"
                  className="enquire-button"
                  onClick={() => {
                    setFormData((previous) => ({
                      ...previous,
                      shootType: service.title,
                    }));
                    openEnquiryForm();
                  }}
                >
                  ENQUIRE NOW <ArrowUpRight size={14} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* GOOGLE REVIEWS */}
      <section className="reviews-section" id="reviews">
        <div className="section-label centered">
          <span></span>
          CLIENT EXPERIENCES
          <span></span>
        </div>

        <h2>
          What Our Clients <em>Say.</em>
        </h2>

        <p className="reviews-description">
          Real experiences. Genuine happiness. Beautiful memories.
        </p>

        <div className="reviews-rating">
          <strong>★★★★★</strong>
          <span>Google Customer Reviews</span>
        </div>

        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <div className="review-card" key={index}>
              <div className="review-top">
                <div className="review-avatar">
                  {review.initial}
                </div>

                <div>
                  <h3>{review.name}</h3>
                  <span>{review.details}</span>
                </div>
              </div>

              {/* Modified for correct alignment */}
              <div className="review-stars-wrapper">
                <div className="review-stars">★★★★★</div>
                <span className="review-date">
                  {review.date}
                </span>
              </div>

              <p>{review.message}</p>

              <div className="review-verified">
                <span>✓</span> Google Review
              </div>
            </div>
          ))}
        </div>

        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noreferrer"
          className="google-reviews-button"
        >
          Read All Google Reviews <ArrowUpRight size={16} />
        </a>
      </section>

      {/* CONTACT CTA */}
      <section className="contact-section" id="contact">
        <p className="section-label centered">
          LET'S CREATE SOMETHING BEAUTIFUL
        </p>

        <h2>
          Your story deserves
          <br />
          to be <em>remembered.</em>
        </h2>

        <p>
          Planning a wedding, pre-wedding shoot, or special event in Aruppukkottai or Virudhunagar District? Let's make it unforgettable.
        </p>

        <button
          type="button"
          className="gold-button"
          onClick={openEnquiryForm}
        >
          Book Your Photography <ArrowUpRight size={16} />
        </button>

        <div className="contact-details">
          <span>
            <MapPin size={14} /> 13/2 East Car Street, Vellaikottai, Aruppukkottai, Tamil Nadu 626101
          </span>

          <span>
            <Phone size={14} /> +91 80159 73383
          </span>

          <span>
            <Clock size={14} /> Mon – Sat · 10 AM – 8 PM, Sunday closed
          </span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#" className="logo">
          <Camera size={18} />
          <span>
            TAKE OKAY
            <small>STUDIOS</small>
          </span>
        </a>

        <div className="footer-links">
          <a
            href="mailto:takeokaystudios.apk@gmail.com"
            className="footer-link"
            title="Email us"
          >
            <Mail size={16} />
            <span>takeokaystudios.apk@gmail.com</span>
          </a>

          <a
            href="tel:+918015973383"
            className="footer-link"
            title="Call us"
          >
            <Phone size={16} />
            <span>+91 80159 73383</span>
          </a>

          <a
            href="https://www.instagram.com/takeokay.studios/"
            target="_blank"
            rel="noreferrer"
            className="footer-link"
            title="Follow us on Instagram"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg"
              alt="Instagram"
              width={18}
              height={18}
              className="social-logo-img"
            />
            <span>@takeokay.studios</span></a><a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer" className="footer-link" title="Review us on Google"><span>Review us on Google</span>
          </a>
        </div>

        <p>© 2026 TAKE OKAY STUDIOS. ALL RIGHTS RESERVED.</p>
      </footer>

      {/* WHATSAPP FLOATING ICON */}
      <a
        href="https://wa.me/918015973383"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          width={36}
          height={36}
          className="whatsapp-logo-img"
        />
      </a>

      {/* ENQUIRY POPUP */}
      {isFormOpen && (
        <div
          className="enquiry-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeEnquiryForm();
            }
          }}
        >
          <div
            className="enquiry-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
          >
            <div className="enquiry-header">
              <div>
                <h2 id="enquiry-title">
                  Photography Enquiry
                </h2>

                <p>
                  Fill in your details and let's plan your shoot.
                </p>
              </div>

              <button
                type="button"
                className="enquiry-close"
                onClick={closeEnquiryForm}
                aria-label="Close enquiry form"
                disabled={isSending}
              >
                <X size={22} />
              </button>
            </div>

            <form
              className="enquiry-form"
              onSubmit={handleSubmit}
            >
              <label>
                Name <span>*</span>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Mobile or WhatsApp Number <span>*</span>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9+\s()-]{7,18}"
                  title="Please enter a valid phone number."
                  required
                />
              </label>

              <label>
                Photoshoot Type <span>*</span>

                <select
                  name="shootType"
                  value={formData.shootType}
                  onChange={handleChange}
                  required
                >
                  <option>Wedding Photography</option>
                  <option>Pre-Wedding Shoots</option>
                  <option>Candid Photography</option>
                  <option>Portrait Photography</option>
                  <option>Events Photography</option>
                  <option>Other Photography Enquiry</option>
                </select>
              </label>

              <div className="enquiry-two-columns">
                <label>
                  Event Date

                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Event Location

                  <input
                    type="text"
                    name="location"
                    placeholder="Enter location"
                    value={formData.location}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <label>
                Message <small>(Optional)</small>

                <textarea
                  name="message"
                  rows="3"
                  placeholder="Tell us about your photography requirements..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </label>

              {formMessage && (
                <p
                  className={
                    formMessage.includes("successfully")
                      ? "enquiry-success"
                      : "enquiry-error"
                  }
                  role="status"
                >
                  {formMessage}
                </p>
              )}

              {/* Submit Button (Aligned) */}
              <button
                type="submit"
                className="enquiry-submit"
                disabled={isSending}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                {isSending ? "Sending..." : "Send Enquiry"}
                {!isSending && <ArrowUpRight size={18} style={{ marginTop: '-2px' }} />}
              </button>

              <p className="enquiry-note">
                Your details will only be used to contact you about
                your enquiry.
              </p>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
