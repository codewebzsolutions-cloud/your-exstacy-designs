# Your Exstacy Designs - E-commerce Prototype

A modern, responsive e-commerce web application prototype built with React, TypeScript, and Tailwind CSS. This project showcases a clean, glassmorphic design aesthetic for a sustainable t-shirt store with full shopping cart functionality and multiple page layouts.

![Project Preview](https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop)

## 🚀 Features

### Core Functionality
- **Multi-page Navigation**: Home, Shop, Product Details, About, Contact
- **Shopping Cart**: Add/remove items, quantity management, persistent state
- **Product Catalog**: Grid layout with product cards and detailed product pages
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Toast Notifications**: User feedback for cart actions and form submissions

### Design & UX
- **Glassmorphic Design**: Modern aesthetic with backdrop blur effects
- **Smooth Animations**: Hover states and micro-interactions
- **Accessible UI**: Built with semantic HTML and ARIA guidelines
- **Typography System**: Inter font with consistent sizing and weights
- **Color System**: Neutral palette with subtle gradients

### Pages & Components
- **Homepage**: Hero section with featured products and brand story
- **Product Listing**: Filterable grid layout with product cards
- **Product Details**: Detailed product view with size selection and cart integration
- **About Page**: Company story, values, timeline, and team information
- **Contact Page**: Contact form, support topics, FAQ, and company details
- **Cart Drawer**: Slide-out cart with quantity controls and checkout preview

## 🛠 Tech Stack

### Frontend Framework
- **React 18** - Component-based UI library
- **TypeScript** - Type-safe JavaScript development
- **Vite** - Fast build tool and development server

### Styling & UI
- **Tailwind CSS v4** - Utility-first CSS framework
- **ShadCN UI** - High-quality React component library
- **Lucide React** - Modern icon library
- **Inter Font** - Professional typography via Google Fonts

### State Management & Utils
- **React Hooks** - Built-in state management (useState, useEffect)
- **Local Storage** - Theme preference persistence
- **Sonner** - Toast notification system

### Development Tools
- **ESLint** - Code linting and formatting
- **TypeScript Compiler** - Type checking
- **Unsplash API** - Dynamic product images

## 📁 Project Structure

```
├── App.tsx                 # Main application component
├── components/
│   ├── AboutPage.tsx       # Company information page
│   ├── CartDrawer.tsx      # Shopping cart sidebar
│   ├── ContactPage.tsx     # Contact form and info
│   ├── Footer.tsx          # Site footer
│   ├── Header.tsx          # Navigation header
│   ├── HomePage.tsx        # Landing page
│   ├── ProductCard.tsx     # Product grid item
│   ├── ProductDetails.tsx  # Individual product page
│   ├── ProductListing.tsx  # Product catalog page
│   ├── figma/
│   │   └── ImageWithFallback.tsx # Image component with fallback
│   └── ui/                 # ShadCN UI components
├── data/
│   └── products.ts         # Mock product data
├── styles/
│   └── globals.css         # Global styles and CSS variables
├── types/
│   └── index.ts           # TypeScript type definitions
└── guidelines/
    └── Guidelines.md      # Development guidelines
```

## 🎨 Design System

### Color Palette
- **Light Mode**: Clean whites and soft grays with dark accents
- **Dark Mode**: Deep blacks and charcoals with light text
- **Brand Colors**: Primary black with subtle secondary tones

### Typography
- **Font Family**: Inter (Google Fonts)
- **Base Size**: 14px
- **Weights**: 300, 400, 500, 600, 700
- **Hierarchy**: Consistent sizing with proper line heights

### Components
- **Glassmorphic Cards**: Backdrop blur with subtle borders
- **Rounded Corners**: 10px border radius (--radius: 0.625rem)
- **Shadows**: Soft, subtle shadows for depth
- **Animations**: Smooth hover transitions and state changes

### Responsive Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd your-exstacy-designs
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
# or
yarn build
```

## 📱 Usage Guide

### Navigation
- **Home**: Brand landing page with featured products
- **Shop**: Browse all available products in a grid layout
- **About**: Learn about the company's story and values
- **Contact**: Get in touch via contact form or support information
- **Cart Icon**: Access shopping cart (shows item count)
- **Theme Toggle**: Switch between light and dark modes

### Shopping Features
1. **Browse Products**: Click on any product card to view details
2. **Add to Cart**: Select size and click "Add to Cart"
3. **View Cart**: Click cart icon to see all items
4. **Manage Quantities**: Use +/- buttons to adjust quantities
5. **Remove Items**: Click remove button to delete from cart

### Responsive Behavior
- **Mobile**: Hamburger menu, stacked layouts, touch-friendly buttons
- **Tablet**: Optimized grid layouts, readable typography
- **Desktop**: Full navigation, multi-column layouts, hover effects

## 🎯 Key Features Deep Dive

### State Management
The application uses React's built-in state management with the following key states:
- `currentPage`: Controls page routing
- `cartItems`: Manages shopping cart contents
- `isDarkMode`: Handles theme switching
- `selectedProduct`: Tracks currently viewed product

### Product Data
Products are stored in a mock data structure with the following properties:
```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  colors: string[];
  sizes: string[];
  description: string;
  features: string[];
}
```

### Cart Functionality
Cart items include:
- Product reference
- Selected size
- Quantity
- Automatic total calculation

### Theme System
- System preference detection
- Local storage persistence
- CSS custom properties for theming
- Smooth theme transitions

## 🎨 Customization

### Updating Brand Colors
Edit the CSS custom properties in `/styles/globals.css`:
```css
:root {
  --primary: #your-color;
  --secondary: #your-color;
  /* Add more color variables */
}
```

### Adding New Products
Update the mock data in `/data/products.ts`:
```typescript
export const mockProducts: Product[] = [
  {
    id: 'new-product',
    name: 'Your Product Name',
    price: 29.99,
    // ... other properties
  }
];
```

### Modifying Components
All components are modular and can be easily customized:
- Edit existing components in `/components/`
- Add new components following the established patterns
- Update types in `/types/index.ts` as needed

## 🔧 Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow React functional component patterns
- Implement proper error handling
- Use semantic HTML elements
- Follow accessibility best practices

### Component Structure
- Keep components focused and single-purpose
- Use proper TypeScript interfaces
- Implement loading states where appropriate
- Handle edge cases and empty states

### Styling Guidelines
- Use Tailwind utility classes
- Avoid custom CSS when possible
- Follow the established design system
- Ensure responsive design principles

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub repository
2. Connect repository to Vercel
3. Deploy automatically on every push

### Netlify
1. Build the project: `npm run build`
2. Upload `dist` folder to Netlify
3. Configure redirects for SPA routing

### Other Platforms
The built files in the `dist` folder can be deployed to any static hosting service.

## 📝 Mock Data & APIs

### Product Images
- Images are sourced from Unsplash API
- Fallback system implemented for offline development
- Easy to replace with actual product photography

### Form Submissions
- Contact form includes client-side validation
- Currently shows success toast (no backend integration)
- Ready for backend API integration

### Future Enhancements
- User authentication system
- Real payment processing
- Inventory management
- Order tracking
- Product reviews and ratings

## 🤝 Contributing

### Development Process
1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes following the established patterns
4. Test thoroughly across different screen sizes
5. Submit a pull request with detailed description

### Code Quality
- Ensure TypeScript compilation passes
- Test responsive design on multiple devices
- Follow existing naming conventions
- Update documentation as needed

## 📄 License

This project is created as a prototype/demo application. Please check licensing requirements for any third-party assets or libraries used.

## 🙏 Acknowledgments

- **ShadCN UI** - Beautiful component library
- **Tailwind CSS** - Excellent utility-first framework
- **Unsplash** - High-quality product photography
- **Lucide Icons** - Clean, modern icon set
- **Inter Font** - Professional typography

## 📞 Support

For questions or support regarding this prototype:
- Check the `/guidelines/Guidelines.md` for development guidelines
- Review component documentation in individual files
- Contact the development team for technical assistance

---

**Note**: This is a prototype application built for demonstration purposes. It includes mock data and simulated functionality. For production use, integrate with real backend services, payment processing, and inventory management systems.