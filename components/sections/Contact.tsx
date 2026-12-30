import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">
            <span className="label-line" />
            Start a conversation
          </p>
          <h2>
            Have an idea
            <br />
            worth <span className="serif-accent">engineering?</span>
          </h2>
          <div className="contact-bottom">
            <p>
              I’m always interested in meaningful conversations, interesting
              technical challenges and opportunities to build impactful
              solutions.
            </p>
            <div className="contact-actions">
              {profile.email ? (
                <div className="contact-channel email-channel">
                  <a
                    className="email-channel-link"
                    href={`mailto:${profile.email}`}
                    aria-label={profile.email}
                  >
                    <span className="channel-icon">
                      <Mail size={19} />
                    </span>
                    <span className="channel-title">Send an email</span>
                    <span className="channel-address">{profile.email}</span>
                  </a>
                  <CopyEmail email={profile.email} />
                </div>
              ) : (
                <p className="contact-placeholder">
                  <Mail size={20} />
                  <span>
                    Direct contact details are being added.
                    <br />
                    <span className="muted">
                      A good conversation starts here.
                    </span>
                  </span>
                </p>
              )}
              <SocialLinks variant="contact" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
