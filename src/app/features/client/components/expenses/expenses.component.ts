import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ClientApiService } from '../../services/api.service';

interface Transaction {
  id: number;
  description: string;
  amount: number;
  date: string;
  category?: string;
  project?: string;
  status?: string;
}

interface ProjectBudget {
  name: string;
  total: number;
  spent: number;
  remaining: number;
}

@Component({
  selector: 'app-expenses',
  standalone: true,
  imports: [CommonModule, HttpClientModule], // Added HttpClientModule
  templateUrl: './expenses.component.html',
  styleUrls: ['./expenses.component.css']
})
export class ExpensesComponent implements OnInit {
  transactions: Transaction[] = [];
  apiError: string | null = null;
  apiSuccess: string | null = null;
  
  // Budget properties
  totalBudget: number = 10000;
  totalSpent: number = 0;
  remainingBudget: number = 0;
  spentPercentage: number = 0;
  
  // Project budget
  projectBudget: ProjectBudget = {
    name: 'Main Project',
    total: 5000,
    spent: 0,
    remaining: 5000
  };
  projectSpentPercentage: number = 0;

  constructor(private apiService: ClientApiService) {}

  ngOnInit(): void {
    this.loadTransactions();
  }

  loadTransactions(): void {
    this.apiError = null;
    this.apiSuccess = null;
    
    this.apiService.getExpenses().subscribe({
      next: (response: any) => {
        console.log('Expenses loaded from Laravel API', response);
        
        // Handle Laravel API response structure
        // Laravel often returns data in a 'data' property
        this.transactions = Array.isArray(response) ? response : response.data || [];
        
        this.calculateTotals();
        this.apiSuccess = 'Expenses loaded successfully!';
      },
      error: (error: any) => {
        console.error('Error loading expenses from Laravel:', error);
        this.apiError = `Failed to connect to Laravel API: ${error.message || 'Unknown error'}`;
        
        // Load hardcoded data as fallback
        this.loadHardcodedTransactions();
      }
    });
  }

  loadHardcodedTransactions(): void {
    this.transactions = [
      { 
        id: 1, 
        description: 'Office Supplies', 
        amount: 250, 
        date: '2024-11-01',
        category: 'Supplies',
        project: 'Main Project',
        status: 'Approved'
      },
      { 
        id: 2, 
        description: 'Software License', 
        amount: 500, 
        date: '2024-11-05',
        category: 'Technology',
        project: 'Development',
        status: 'Approved'
      },
      { 
        id: 3, 
        description: 'Marketing Campaign', 
        amount: 1200, 
        date: '2024-11-10',
        category: 'Marketing',
        project: 'Q4 Campaign',
        status: 'Pending'
      },
      { 
        id: 4, 
        description: 'Team Lunch', 
        amount: 150, 
        date: '2024-11-15',
        category: 'Meals',
        project: 'Team Building',
        status: 'Approved'
      }
    ];
    this.calculateTotals();
  }

  calculateTotals(): void {
    // Calculate total spent
    this.totalSpent = this.transactions.reduce((sum, t) => sum + t.amount, 0);
    
    // Calculate remaining budget
    this.remainingBudget = this.totalBudget - this.totalSpent;
    
    // Calculate spent percentage
    this.spentPercentage = (this.totalSpent / this.totalBudget) * 100;
    
    // Update project budget (assuming all transactions are for the project)
    this.projectBudget.spent = this.totalSpent;
    this.projectBudget.remaining = this.projectBudget.total - this.totalSpent;
    this.projectSpentPercentage = (this.projectBudget.spent / this.projectBudget.total) * 100;
  }

  viewExpense(transaction: Transaction): void {
    console.log('Viewing expense:', transaction);
    alert(`Expense Details:\n\nDescription: ${transaction.description}\nAmount: $${transaction.amount}\nDate: ${transaction.date}`);
  }

  exportTransactions(): void {
    console.log('Exporting transactions...');
    
    // Convert to CSV
    const headers = ['ID', 'Description', 'Amount', 'Date', 'Category', 'Project', 'Status'];
    const csvContent = [
      headers.join(','),
      ...this.transactions.map(t => 
        `${t.id},"${t.description}",${t.amount},${t.date},"${t.category || 'N/A'}","${t.project || 'N/A'}","${t.status || 'N/A'}"`
      )
    ].join('\n');
    
    // Create download
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'expenses_export.csv';
    link.click();
    window.URL.revokeObjectURL(url);
  }
}