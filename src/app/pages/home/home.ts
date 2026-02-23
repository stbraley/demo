import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  features = [
    {
      icon: '\u{1F4CA}',
      title: 'Real-Time Dashboards',
      description: 'Monitor your KPIs in real-time with customizable dashboards that update as your data flows in.',
      gradient: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(14,165,233,0.1))'
    },
    {
      icon: '\u{1F916}',
      title: 'AI-Powered Predictions',
      description: 'Leverage machine learning to forecast trends and identify anomalies before they impact your business.',
      gradient: 'linear-gradient(135deg, rgba(244,63,94,0.1), rgba(251,146,60,0.1))'
    },
    {
      icon: '\u{1F50C}',
      title: 'Seamless Integrations',
      description: 'Connect with 100+ popular tools including Salesforce, HubSpot, Google Analytics, and more.',
      gradient: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(14,165,233,0.1))'
    },
    {
      icon: '\u{1F512}',
      title: 'Enterprise Security',
      description: 'SOC 2 Type II certified with end-to-end encryption, SSO, and role-based access controls.',
      gradient: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(168,85,247,0.1))'
    },
    {
      icon: '\u{1F4C8}',
      title: 'Custom Reports',
      description: 'Build pixel-perfect reports with our drag-and-drop builder and share them with your team.',
      gradient: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(244,63,94,0.1))'
    },
    {
      icon: '\u{1F465}',
      title: 'Team Collaboration',
      description: 'Annotate, comment, and share insights with your team. Real-time collaboration built in.',
      gradient: 'linear-gradient(135deg, rgba(14,165,233,0.1), rgba(16,185,129,0.1))'
    }
  ];
}
