import { Linkedin, Mail, Phone, Github, MapPin } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';
import { NewsletterForm } from './newsletter-form';
import { profileConfig } from '@/lib/profile-config';

export function SiteFooter() {
  return (
    <footer className="border-t bg-background text-foreground dark:bg-[#020817] w-full">
      <div className="container max-w-6xl py-12 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          
          {/* LEFT: Info & Socials (Swapped) */}
          <div className="flex flex-col justify-between py-1 space-y-8">
            <div className="space-y-4 w-full">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Get in touch</p>
              <div className="space-y-3">
                <Link href={`mailto:${profileConfig.email}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <Mail className="h-4 w-4 text-[#3b82f6]" /> {profileConfig.email}
                </Link>
                <Link href={`tel:${profileConfig.phone}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <Phone className="h-4 w-4 text-[#3b82f6]" /> {profileConfig.phone}
                </Link>
                <p className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-[#3b82f6]" /> Available Worldwide
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Follow Me</p>
              <div className="flex gap-3">
                {[
                  { icon: Linkedin, href: profileConfig.socialLinks.linkedin, label: "LinkedIn" },
                  { icon: Github, href: profileConfig.socialLinks.github, label: "GitHub" },
                ].map((social, i) => (
                  <Button
                    key={i}
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 rounded-full border border-border hover:bg-accent transition-colors"
                    asChild
                  >
                    <Link href={social.href} target="_blank" rel="noopener noreferrer">
                      <social.icon className="h-4 w-4" />
                      <span className="sr-only">{social.label}</span>
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Branding & Action (Swapped) */}
          <div className="space-y-8 md:text-right flex flex-col md:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-3">
                Let's build something <span className="text-primary dark:text-[#3b82f6]">extraordinary</span>.
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-sm md:ml-auto">
                Available for freelance work. If you have a project that needs a creative touch, let's talk!
              </p>
            </div>

            <div className="flex items-center gap-3 md:justify-end">
              <Button 
                className="bg-[#0087e0] hover:bg-[#0071bc] text-white rounded-md px-5 py-2 h-10 text-sm font-semibold transition-all shadow-sm"
                asChild
              >
                <Link href={profileConfig.socialLinks.freelancer} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <div className="bg-white rounded-sm p-0.5 flex items-center justify-center">
                    <img 
                      src="https://static.vecteezy.com/system/resources/previews/050/816/802/non_2x/freelancer-transparent-icon-free-png.png" 
                      alt="Freelancer" 
                      className="h-4 w-4 object-contain"
                    /> 
                  </div>
                  Hire Me
                </Link>
              </Button>
              
              <Button variant="outline" className="rounded-md px-5 py-2 h-10 text-sm font-medium" asChild>
                <Link href={`mailto:${profileConfig.email}`}>Contact</Link>
              </Button>
            </div>

            <div className="pt-6 w-full max-w-xs">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3">Newsletter</p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-12 pt-6 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground text-[12px]">
          <p>© 2026 {profileConfig.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-foreground transition-colors underline-offset-4 hover:underline">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors underline-offset-4 hover:underline">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}