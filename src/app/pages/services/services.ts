import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  plans = [
    {
      name: 'Starter',
      price: '29',
      description: 'Perfect for small teams getting started with analytics.',
      features: ['Up to 5 team members', '10,000 data points/month', '5 custom dashboards', 'Email support', 'Basic integrations'],
      popular: false,
      cta: 'Start Free Trial'
    },
    {
      name: 'Professional',
      price: '79',
      description: 'For growing teams that need advanced analytics capabilities.',
      features: ['Up to 25 team members', '100,000 data points/month', 'Unlimited dashboards', 'Priority support', 'Advanced integrations', 'AI-powered insights', 'Custom reports'],
      popular: true,
      cta: 'Start Free Trial'
    },
    {
      name: 'Enterprise',
      price: '199',
      description: 'For large organizations with complex analytics needs.',
      features: ['Unlimited team members', 'Unlimited data points', 'Unlimited dashboards', 'Dedicated support', 'All integrations', 'AI & ML features', 'Custom branding', 'SSO & SAML', 'SLA guarantee'],
      popular: false,
      cta: 'Contact Sales'
    }
  ];
}
