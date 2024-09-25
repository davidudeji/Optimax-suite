import { Component } from '@angular/core';

@Component({
  selector: 'app-live-chat',
  templateUrl: './live-chat.component.html',
  styleUrls: ['./live-chat.component.css'],
})
export class LiveChatComponent {
  isChatVisible: boolean = false; // Initially chat is not visible
  messages: { role: string; content: string }[] = [
    {
      role: 'assistant',
      content: "Hi I'm the Physics Support Agent, how can I help today?",
    },
  ];
  message: string = '';

  toggleChat() {
    this.isChatVisible = !this.isChatVisible; // Toggle the visibility
  }

  async sendMessages() {
    const userMessage = this.message;
    this.message = '';
    this.messages.push({ role: 'user', content: userMessage });
    this.messages.push({ role: 'assistant', content: '' });

    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ...this.messages,
        { role: 'user', content: userMessage },
      ]),
    });

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    let result = '';
    if (reader) {
      const processText = async ({
        done,
        value,
      }: {
        done: boolean;
        value?: Uint8Array;
      }): Promise<string> => {
        if (done) {
          return result;
        }
        const text = decoder.decode(value || new Uint8Array(), {
          stream: true,
        });
        this.messages[this.messages.length - 1].content += text;
        return reader.read().then(processText);
      };
      await reader.read().then(processText);
    }
  }
}
