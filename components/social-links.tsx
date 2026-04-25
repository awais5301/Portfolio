import { Github, Linkedin, Mail, Phone, ExternalLink } from 'lucide-react'
import { Button } from "./ui/button"
import Link from "next/link"
import { profileConfig } from '@/lib/profile-config'

export function SocialLinks() {
  return (
    <div className="flex items-center gap-2">
      {/* GitHub */}
      <Button variant="ghost" size="icon" className="rounded-full w-9 h-9" asChild>
        <Link href={profileConfig.socialLinks.github} target="_blank" rel="noopener noreferrer">
          <Github className="h-4 w-4" />
          <span className="sr-only">GitHub</span>
        </Link>
      </Button>

      {/* LinkedIn */}
      <Button variant="ghost" size="icon" className="rounded-full w-9 h-9" asChild>
        <Link href={profileConfig.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
          <Linkedin className="h-4 w-4" />
          <span className="sr-only">LinkedIn</span>
        </Link>
      </Button>

      {/* Freelancer.com (Temporary External Link Icon) */}
      <Button variant="ghost" size="icon" className="rounded-full w-9 h-9" asChild>
        <Link href={profileConfig.socialLinks.freelancer} target="_blank" rel="noopener noreferrer">
          <ExternalLink className="h-4 w-4" />
          <span className="sr-only">Freelancer</span>
        </Link>
      </Button>

      {/* Email */}
      <Button variant="ghost" size="icon" className="rounded-full w-9 h-9" asChild>
        <Link href={`mailto:${profileConfig.email}`}>
          <Mail className="h-4 w-4" />
          <span className="sr-only">Email</span>
        </Link>
      </Button>

      {/* Phone */}
      <Button variant="ghost" size="icon" className="rounded-full w-9 h-9" asChild>
        <Link href={`tel:${profileConfig.phone}`}>
          <Phone className="h-4 w-4" />
          <span className="sr-only">Phone</span>
        </Link>
      </Button>
    </div>
  )
}