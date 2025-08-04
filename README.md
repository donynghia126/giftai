# 🎁 GiftAI - Chuyên gia quà tặng cá nhân của bạn

> **Biến việc tặng quà từ áp lực thành niềm vui** - Tìm món quà hoàn hảo chỉ trong 60 giây với AI

## 🎯 **Concept & Vision**

GiftAI là nền tảng AI thông minh giúp người dùng tìm kiếm quà tặng phù hợp nhất cho người thân một cách nhanh chóng, giảm bớt căng thẳng khi lựa chọn và tăng thêm ý nghĩa cho món quà.

### **Target Audience**

- **Chính**: Nam giới 25-40 tuổi, bận rộn, sống ở thành thị
- **Phụ**: Nhân viên văn phòng, con cái muốn tặng quà cha mẹ, bất kỳ ai cảm thấy "bí" ý tưởng

### **Persona Example: Anh Trần Hoàng Minh**

- Tuổi: 30, Nghề: Lập trình viên
- Pain Point: Không biết chọn quà cho bạn gái, sợ mua sai ý
- Gain Point: Tìm được món quà "chắc chắn" bạn gái sẽ thích trong 60 giây

## 🚀 **Core Features**

### ✅ **Đã triển khai**

1. **🤖 Hệ thống gợi ý AI**

   - Tích hợp Google Gemini AI
   - Phân tích đa chiều: tuổi, giới tính, sở thích, ngân sách, dịp
   - Gợi ý bằng tiếng Việt với lý do cụ thể

2. **💳 Responsive UI/UX**

   - Mobile-first design
   - Tông màu sang trọng: Navy Blue, Gold, Cream
   - Hero section với CTA rõ ràng
   - Form nhập liệu trực quan

3. **📝 Blog Section**

   - Content SEO-friendly
   - "Top 10 quà tặng...", "Tâm lý học trong việc chọn quà"
   - Newsletter signup

4. **⚙️ How It Works**
   - 4-step process visualization
   - Trust indicators

### 🔄 **Roadmap**

1. **Trang chi tiết sản phẩm**: Link affiliate (Amazon, Tiki, Shopee)
2. **Dịch vụ gia tăng**: Gói quà, thiệp tay, giao hàng nhanh
3. **Bộ lọc nâng cao**: Tìm kiếm theo danh mục, giá cả
4. **User accounts**: Lưu lịch sử, preferences
5. **A/B testing**: Optimize conversion

## 🛠 **Tech Stack**

### **Frontend**

- **Framework**: Next.js 15.4.5 (React 19.1.0)
- **Styling**: Tailwind CSS v4 + Custom gradients
- **Deployment**: Vercel (planned)
- **Port**: 3001

### **Backend**

- **Framework**: Ruby on Rails 8.0.2
- **Database**: SQLite (dev), PostgreSQL (prod planned)
- **AI Integration**: Google Gemini AI (gemini-2.5-flash)
- **Port**: 3000

### **Key Dependencies**

```json
// Frontend
"next": "15.4.5"
"tailwindcss": "^4.1.11"
"@tailwindcss/postcss": "^4"
"axios": "^1.11.0"

// Backend
"rails": "~> 8.0.2"
"gemini-ai": "~> 4.3.0"
"rack-cors": true
```

## 🎨 **Design System**

### **Color Palette**

- Primary: `#001f3f` (Navy Blue)
- Secondary: `#FFD700` (Gold)
- Accent: `#FFA500` (Orange)
- Background: `#FFFDD0` (Cream)
- Neutral: `#F0F8FF` (Alice Blue)

### **Typography**

- Headings: Bold, gradient text effects
- Body: Clean, readable fonts
- CTAs: Prominent with hover effects

### **Components**

- Gradient buttons with hover animations
- Card-based product display
- Step-by-step process visualization
- Trust badges and social proof

## 📁 **Project Structure**

```
gift-ai-project/
├── frontend/               # Next.js App
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx    # Main homepage
│   │   │   ├── layout.tsx  # Root layout
│   │   │   └── globals.css # Tailwind styles
│   │   └── components/
│   │       ├── Header.tsx      # Navigation
│   │       ├── Footer.tsx      # Footer links
│   │       ├── HowItWorks.tsx  # Process explanation
│   │       └── BlogSection.tsx # SEO content
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── backend/                # Rails API
│   ├── app/
│   │   ├── controllers/
│   │   │   └── ai_controller.rb  # Gemini AI integration
│   │   └── models/
│   │       └── product.rb        # Product model
│   ├── config/
│   │   ├── routes.rb
│   │   └── database.yml
│   ├── Gemfile
│   └── .env                # API keys
│
└── README.md
```

## 🚀 **Setup & Installation**

### **Prerequisites**

- Node.js 18+ & Yarn
- Ruby 3.3.6 & Rails 8.0.2
- Google Gemini API Key

### **Backend Setup**

```bash
cd backend
bundle install
rails db:create db:migrate db:seed
echo "GEMINI_API_KEY=your_api_key_here" > .env
rails s  # Runs on port 3000
```

### **Frontend Setup**

```bash
cd frontend
yarn install
yarn dev --port 3001  # Runs on port 3001
```

## 🔧 **Development**

### **Known Issues & Solutions**

1. **SSL Certificate Error**: Fixed with Faraday SSL config
2. **Tailwind CSS v4**: Updated PostCSS configuration
3. **Port Conflicts**: Backend:3000, Frontend:3001
4. **SQLite vs PostgreSQL**: Updated queries for compatibility

### **Environment Variables**

```bash
# Backend (.env)
GEMINI_API_KEY=AIzaSy...
SSL_CERT_FILE=path/to/cacert.pem

# Frontend
PORT=3001
```

## 📊 **Business Model & Monetization**

### **Revenue Streams**

1. **Affiliate Commission**: 3-8% from partner stores
2. **Premium Services**: Gift wrapping, personal notes (₫50,000-200,000)
3. **Subscription**: Premium AI suggestions (₫99,000/month)
4. **Corporate**: B2B gift solutions for companies

### **KPIs to Track**

- Conversion rate: Form completion → Product click
- Affiliate revenue per user
- User retention & engagement
- Customer satisfaction scores

## 🎯 **Marketing Strategy**

### **SEO Content**

- "Top 10 quà tặng sinh nhật cho bạn gái"
- "Tâm lý học trong việc chọn quà"
- "Xu hướng quà tặng 2025"

### **Paid Advertising**

- Facebook/Instagram: Targeting 25-40 male urban demographic
- Google Ads: "quà tặng", "sinh nhật bạn gái", "valentine"
- Influencer partnerships

### **Launch Strategy**

1. Beta testing with 100 users
2. Content marketing & SEO
3. Social media campaigns
4. KOL partnerships
5. PR & media outreach

## 📈 **Analytics & Optimization**

### **Tracking Setup**

- Google Analytics 4
- Facebook Pixel
- Conversion tracking for affiliate links
- User behavior analysis (Hotjar planned)

### **A/B Testing Plans**

- Hero section copy variations
- Form field optimization
- CTA button colors and text
- AI suggestion presentation

## 🤝 **Team & Contributors**

- **Product Owner**: Strategy & business development
- **Developer**: Full-stack development (Next.js + Rails)
- **AI Integration**: Gemini API optimization
- **Designer**: UI/UX design (planned)

## 📄 **License & Legal**

- Privacy Policy: User data protection
- Terms of Service: Platform usage rules
- Affiliate Disclosures: Transparent commission structure
- GDPR Compliance: EU user data handling

---

**🎁 Slogan**: "GiftAI - Chuyên gia quà tặng cá nhân của bạn"

**🌐 Website**: https://giftai.vn (planned)

**📧 Contact**: support@giftai.vn

---

> Built with ❤️ in Vietnam • Powered by AI • Making gift-giving joyful again
