import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Message {
  sender: 'user' | 'pm';
  senderName: string;
  text: string;
  timestamp: string;
  category?: string;
}

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.css'
})
export class FeedbackComponent implements OnInit {
  projectManager = {
    name: 'Sarah Johnson',
    status: 'Online',
    availability: 'Available Mon-Fri, 9am-6pm'
  };

  responseTime = 'Typically within 24 hours on business days';
  
  capabilities = [
    'Ask questions about project status',
    'Provide feedback on deliverables',
    'Request clarification on expenses',
    'Schedule review meetings',
    'Report issues or concerns'
  ];

  messages: Message[] = [];
  newMessage: string = '';
  selectedCategory: string = 'general';

  ngOnInit(): void {
    this.loadMessages();
  }

  loadMessages(): void {
    this.messages = [
      {
        sender: 'pm',
        senderName: 'Project Manager',
        text: "Hello! Welcome to the client portal. I'm here to help with any questions or concerns you may have about your projects.",
        timestamp: 'Nov 1, 9:00 AM',
        category: 'general'
      }
    ];
  }

  sendMessage(): void {
    if (this.newMessage.trim()) {
      this.messages.push({
        sender: 'user',
        senderName: 'You',
        text: this.newMessage,
        timestamp: this.getCurrentTime(),
        category: this.selectedCategory
      });
      
      this.newMessage = '';
      
      // Simulate PM response
      setTimeout(() => {
        this.messages.push({
          sender: 'pm',
          senderName: 'Project Manager',
          text: 'Thank you for your message! I\'ll review this and get back to you shortly.',
          timestamp: this.getCurrentTime(),
          category: 'general'
        });
      }, 1000);
    }
  }

  getCurrentTime(): string {
    const now = new Date();
    return now.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  }
}