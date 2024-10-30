import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-bloghome',
  templateUrl: './bloghome.component.html',
  styleUrl: './bloghome.component.css',
})
export class BloghomeComponent implements OnInit {
  samplePosts = [
    {
      id: 1,
      image: 'https://picsum.photos/seed/sample1/800/600',
      category: 'Technology',
      title: 'The Future of Artificial Intelligence',
      author: 'Jane Doe',
      authorImage: '/',
      description:
        'An exploration into the future of AI and its potential impacts on various industries.',
      date: '2024-09-30',
      tags: ['AI', 'Technology', 'Future'],
      content: [
        'As AI continues to evolve, industries are discovering ways to implement its powerful capabilities.',
        'From healthcare to finance, AI is transforming the way we live and work.',
      ],
      comments: [
        {
          id: 1,
          content: "Incredible insights into AI's future!",
          author: 'John Smith',
          date: '2024-10-01',
        },
        {
          id: 2,
          content: 'I look forward to seeing how AI shapes our world.',
          author: 'Anna Liu',
          date: '2024-10-02',
        },
      ],
    },
    // Add more posts as needed...
  ];

  posts = this.samplePosts;
  currentPage = 1;
  postsPerPage = 6;
  currentPosts = this.posts.slice(0, this.postsPerPage);

  ngOnInit() {
    this.paginate(this.currentPage);
  }

  paginate(page: number) {
    const start = (page - 1) * this.postsPerPage;
    this.currentPosts = this.posts.slice(start, start + this.postsPerPage);
    this.currentPage = page;
  }
}
