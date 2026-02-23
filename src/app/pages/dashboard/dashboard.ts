import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [DecimalPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  stats = [
    { label: 'Total Revenue', value: '$48,352', change: '+12.5%', positive: true, icon: '\u{1F4B0}' },
    { label: 'Active Users', value: '2,847', change: '+8.2%', positive: true, icon: '\u{1F465}' },
    { label: 'Conversion Rate', value: '3.24%', change: '-0.4%', positive: false, icon: '\u{1F4C8}', noHover: true },
    { label: 'Avg. Session', value: '4m 32s', change: '+15.3%', positive: true, icon: '\u{23F1}\u{FE0F}' }
  ];

  recentActivity = [
    { user: 'Sarah Chen', action: 'Generated quarterly report', time: '2 min ago', avatar: 'SC' },
    { user: 'Mike Rodriguez', action: 'Updated dashboard filters', time: '15 min ago', avatar: 'MR' },
    { user: 'Emily Watson', action: 'Shared analytics with team', time: '1 hour ago', avatar: 'EW' },
    { user: 'James Park', action: 'Connected new data source', time: '2 hours ago', avatar: 'JP' },
    { user: 'Anna Liu', action: 'Created custom visualization', time: '3 hours ago', avatar: 'AL' }
  ];

  chartData = [35, 55, 40, 65, 50, 75, 60, 80, 70, 85, 78, 92];
  chartMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  topPages = [
    { page: '/dashboard', views: 12453, percentage: 92 },
    { page: '/analytics', views: 8921, percentage: 78 },
    { page: '/reports', views: 6234, percentage: 65 },
    { page: '/settings', views: 3122, percentage: 42 },
    { page: '/integrations', views: 1890, percentage: 28 }
  ];
}
