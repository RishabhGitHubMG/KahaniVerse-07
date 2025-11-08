import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  
  getMockCategories() {
    return {
      audiobook_categories: ['कथा', 'इतिहास', 'आध्यात्मिकता', 'विज्ञान कथा'],
      blog_categories: ['संस्कृति', 'साहित्य', 'जीवन कौशल', 'समाचार']
    };
  }

  getMockAudiobooks() {
    return [
      {
        id: '1',
        title: 'महाभारत की कथा',
        duration: '2h 30m',
        thumbnail: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=400&h=300&fit=crop',
        link: 'https://youtube.com',
        category: 'कथा',
        featured: true,
        view_count: 342
      },
      {
        id: '2',
        title: 'रामायण की गाथा',
        duration: '3h 15m',
        thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
        link: 'https://youtube.com',
        category: 'कथा',
        featured: true,
        view_count: 289
      },
      {
        id: '3',
        title: 'भारतीय इतिहास',
        duration: '1h 45m',
        thumbnail: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=300&fit=crop',
        link: 'https://youtube.com',
        category: 'इतिहास',
        featured: false,
        view_count: 156
      },
      {
        id: '4',
        title: 'आध्यात्मिक शिक्षा',
        duration: '2h 00m',
        thumbnail: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&h=300&fit=crop',
        link: 'https://youtube.com',
        category: 'आध्यात्मिकता',
        featured: false,
        view_count: 234
      },
      {
        id: '5',
        title: 'भविष्य की कल्पना',
        duration: '1h 30m',
        thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop',
        link: 'https://youtube.com',
        category: 'विज्ञान कथा',
        featured: false,
        view_count: 198
      },
      {
        id: '6',
        title: 'संस्कृति की विरासत',
        duration: '2h 45m',
        thumbnail: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=300&fit=crop',
        link: 'https://youtube.com',
        category: 'संस्कृति',
        featured: true,
        view_count: 412
      }
    ];
  }

  getMockBlogs() {
    return [
      {
        id: '1',
        title: 'हिंदी साहित्य का महत्व',
        excerpt: 'हिंदी साहित्य हमारी संस्कृति और परंपरा का एक अभिन्न अंग है। यह हमें अपनी जड़ों से जुड़े रहने में मदद करता है।',
        date: new Date('2024-01-15'),
        category: 'साहित्य',
        featured: true,
        view_count: 523
      },
      {
        id: '2',
        title: 'कहानियाँ जो हृदय को छूती हैं',
        excerpt: 'कहानियों की शक्ति अप्रतिरोध्य है। वे हमें सिखाती हैं, प्रेरित करती हैं और हमारे जीवन को बदल देती हैं।',
        date: new Date('2024-01-10'),
        category: 'संस्कृति',
        featured: false,
        view_count: 312
      },
      {
        id: '3',
        title: 'आवाज की शक्ति',
        excerpt: 'जब हम किसी कहानी को सुनते हैं, तो हम केवल शब्द नहीं सुनते बल्कि एक भावनात्मक यात्रा पर निकल पड़ते हैं।',
        date: new Date('2024-01-05'),
        category: 'जीवन कौशल',
        featured: false,
        view_count: 278
      },
      {
        id: '4',
        title: 'परंपरा और आधुनिकता का मेल',
        excerpt: 'आज का समय परंपरा और आधुनिकता के बीच एक सुंदर संतुलन की मांग ���रता है। KahaniVerse इसी मिश्रण को प्रस्तुत करता है।',
        date: new Date('2023-12-28'),
        category: 'संस्कृति',
        featured: true,
        view_count: 445
      },
      {
        id: '5',
        title: 'डिजिटल युग में साहित्य',
        excerpt: 'डिजिटल माध्यम ने साहित्य को नए आयाम दिए हैं। ऑडियोबुक्स और पॉडकास्ट ने पढ़ने के अनुभव को बदल दिया है।',
        date: new Date('2023-12-20'),
        category: 'साहित्य',
        featured: false,
        view_count: 367
      },
      {
        id: '6',
        title: 'कहानी सुनने की कला',
        excerpt: 'एक अच्छे वक्ता की कला यह है कि वह श्रोताओं को कहानी में पूरी तरह डुबो दे और उन्हें एक अलग दुनिया में ले जाए।',
        date: new Date('2023-12-15'),
        category: 'जीवन कौशल',
        featured: false,
        view_count: 289
      }
    ];
  }
}
