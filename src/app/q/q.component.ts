import { Component } from '@angular/core';

@Component({
  selector: 'app-q',
  templateUrl: './q.component.html',
  styleUrl: './q.component.css'
})
export class QComponent {
  
  qaList = [
    { question: 'What is ERP?', answer: 'ERP stands for Enterprise Resource Planning.', expanded: false },
    { question: 'Why use ERP?', answer: 'ERP integrates various business processes and improves efficiency.', expanded: false },
    { question: 'How does ERP work?', answer: 'ERP systems use a common database to streamline operations.', expanded: false },
    { question: 'What are the benefits of ERP?', answer: 'ERP systems provide real-time information, improve productivity, and reduce costs.', expanded: false },
    { question: 'How to implement ERP?', answer: 'ERP implementation involves planning, customization, and training.', expanded: false },
    { question: 'What are the types of ERP?', answer: 'There are various types of ERP systems including cloud-based, on-premise, and hybrid.', expanded: false }
  ];
 

  toggleAnswer(item: any) {
    item.expanded = !item.expanded;
  }
}
