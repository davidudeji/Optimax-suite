import { Component } from '@angular/core';

@Component({
  selector: 'app-live-chat',
  templateUrl: './live-chat.component.html',
  styleUrl: './live-chat.component.css'
})

export class LiveChatComponent {
  isChatVisible: boolean = false; // Initially chat is not visible

  toggleChat() {
    this.isChatVisible = !this.isChatVisible; // Toggle the visibility
  }
}






// export class LiveChatComponent {
// isChatVisible: any;
// toggleChat() {
// throw new Error('Method not implemented.');
// }

// }
