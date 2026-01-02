# vCard Personal Portfolio - Next.js Migration

Đây là project portfolio cá nhân được migrate từ HTML/CSS/JavaScript thuần sang Next.js 16.

## 🚀 Tính năng

- ✅ Portfolio website với 5 trang: About, Resume, Portfolio, Blog, Contact
- ✅ Responsive design cho mọi thiết bị
- ✅ Sidebar với thông tin cá nhân
- ✅ Navigation tab-based
- ✅ Testimonials modal
- ✅ Portfolio filter theo category
- ✅ Contact form với validation
- ✅ Tích hợp Ionicons
- ✅ Google Maps embed
- ✅ Smooth animations

## 📦 Cài đặt

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build production
npm run build

# Chạy production
npm start
```

## 🎨 Cấu trúc thư mục

```
vcard-portfolio-nextjs/
├── app/
│   ├── components/        # React components
│   │   ├── About.tsx      # Trang About
│   │   ├── Blog.tsx       # Trang Blog
│   │   ├── Contact.tsx    # Trang Contact
│   │   ├── Navbar.tsx     # Navigation bar
│   │   ├── Portfolio.tsx  # Trang Portfolio
│   │   ├── Resume.tsx     # Trang Resume
│   │   └── Sidebar.tsx    # Sidebar component
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── style.css          # Global styles
├── public/
│   └── images/            # All images and icons
├── global.d.ts            # TypeScript definitions
└── next.config.ts         # Next.js config
```

## ⚙️ Tùy chỉnh

### Thay đổi thông tin cá nhân

Mở file `app/page.tsx` và chỉnh sửa các object data:

```typescript
const sidebarData = {
  name: 'Your Name',
  title: 'Your Title',
  email: 'your.email@example.com',
  // ... các thông tin khác
};
```

### Thay đổi nội dung

- **About**: Chỉnh sửa `aboutData` trong `page.tsx`
- **Resume**: Chỉnh sửa `resumeData` trong `page.tsx`
- **Portfolio**: Chỉnh sửa `portfolioData` trong `page.tsx`
- **Blog**: Chỉnh sửa `blogData` trong `page.tsx`
- **Contact**: Chỉnh sửa `contactData` trong `page.tsx`

### Thay đổi hình ảnh

Thay thế các file trong thư mục `public/images/`:

- `my-avatar.png` - Avatar của bạn
- `project-*.jpg/png` - Hình ảnh portfolio
- `blog-*.jpg` - Hình ảnh blog posts
- `avatar-*.png` - Avatar testimonials
- `logo-*-color.png` - Logo clients

### Thay đổi styles

Chỉnh sửa file `app/style.css` để thay đổi màu sắc, font chữ, spacing, etc.

## 🔧 Công nghệ sử dụng

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Ionicons** - Icon library
- **Google Fonts** - Poppins font family

## 📝 Credits

Original design: [codewithsadee](https://github.com/codewithsadee/vcard-personal-portfolio)

Migrated to Next.js by GitHub Copilot

## 📄 License

Xem file LICENSE để biết thêm chi tiết.
