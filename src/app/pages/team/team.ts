import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-team',
  imports: [RouterLink],
  templateUrl: './team.html',
  styleUrl: './team.css',
})
export class Team {
  teamMembers = [
    {
      name: 'Alexandra Rivera',
      role: 'CEO & Co-Founder',
      bio: 'Former VP of Data at Fortune 500. 15+ years in analytics and AI.',
      initials: 'AR',
      gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)'
    },
    {
      name: 'Marcus Chen',
      role: 'CTO & Co-Founder',
      bio: 'Ex-Google engineer. Built data platforms serving billions of queries.',
      initials: 'MC',
      gradient: 'linear-gradient(135deg, #0ea5e9, #06b6d4)'
    },
    {
      name: 'Priya Sharma',
      role: 'VP of Engineering',
      bio: 'Led engineering at two unicorn startups. Expert in scalable systems.',
      initials: 'PS',
      gradient: 'linear-gradient(135deg, #f43f5e, #fb7185)'
    },
    {
      name: 'David Okonkwo',
      role: 'Head of Design',
      bio: 'Award-winning designer. Previously at Apple and Figma.',
      initials: 'DO',
      gradient: 'linear-gradient(135deg, #10b981, #34d399)'
    },
    {
      name: 'Sarah Mitchell',
      role: 'Head of Data Science',
      bio: 'PhD in ML from MIT. Published 30+ papers on predictive analytics.',
      initials: 'SM',
      gradient: 'linear-gradient(135deg, #f59e0b, #fbbf24)'
    },
    {
      name: 'James Nakamura',
      role: 'VP of Sales',
      bio: '12 years in enterprise SaaS. Grew revenue 10x at previous company.',
      initials: 'JN',
      gradient: 'linear-gradient(135deg, #8b5cf6, #a78bfa)'
    }
  ];

  values = [
    {
      icon: '\u{1F3AF}',
      title: 'Customer First',
      desc: 'Every decision we make starts with how it impacts our customers.'
    },
    {
      icon: '\u{1F4A1}',
      title: 'Innovation',
      desc: 'We push boundaries and embrace new ideas to solve complex problems.'
    },
    {
      icon: '\u{1F91D}',
      title: 'Transparency',
      desc: 'We believe in open communication, honest feedback, and clear expectations.'
    },
    {
      icon: '\u{1F331}',
      title: 'Growth',
      desc: 'We invest in our people and create opportunities for continuous learning.'
    }
  ];
}
