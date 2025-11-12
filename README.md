# Pixabay Image Search

A professional, modern web application for searching and browsing images from Pixabay's extensive library of free stock photos.

![React](https://img.shields.io/badge/React-19.2.0-blue.svg)
![Vite](https://img.shields.io/badge/Vite-7.2.2-646CFF.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1.17-38B2AC.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## 🌟 Features

- **🔍 Real-time Image Search** - Search millions of high-quality images from Pixabay
- **📱 Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **⚡ Fast Performance** - Built with Vite for lightning-fast development and production builds
- **🎨 Modern UI** - Clean, professional interface with Tailwind CSS
- **🖼️ Image Grid** - Beautiful responsive grid layout with hover effects
- **📊 Image Details** - View likes, views, and photographer information
- **🔗 Direct Links** - Quick access to original images on Pixabay
- **♿ Accessible** - Follows web accessibility best practices
- **🎯 Error Handling** - Comprehensive error messages and loading states

## 🛠️ Technologies

- **React 19.2.0** - Modern UI library
- **Vite 7.2.2** - Next-generation frontend tooling
- **Tailwind CSS 4.1.17** - Utility-first CSS framework
- **Pixabay API** - Free image search API

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- A **Pixabay API key** (free)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd pixabay-image-search
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Get Your Pixabay API Key

1. Visit [Pixabay API Documentation](https://pixabay.com/api/docs/)
2. Sign up for a free account if you don't have one
3. Navigate to the API section to get your API key

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit the `.env` file and add your API key:

```env
VITE_PIXABAY_API_KEY=your_actual_api_key_here
```

⚠️ **Important**: Never commit your `.env` file to version control. It's already included in `.gitignore`.

### 5. Run the Development Server

```bash
npm run dev
```

The application will open at `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🏗️ Project Structure

```
pixabay-image-search/
├── src/
│   ├── components/          # React components
│   │   ├── SearchBar.jsx    # Search input component
│   │   ├── ImageCard.jsx    # Individual image card
│   │   ├── ImageGrid.jsx    # Grid layout for images
│   │   ├── LoadingSpinner.jsx
│   │   ├── ErrorMessage.jsx
│   │   └── EmptyState.jsx
│   ├── services/            # API services
│   │   └── pixabayApi.js    # Pixabay API integration
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Tailwind CSS imports
├── public/                  # Static assets
├── .env.example             # Environment variables template
├── .gitignore              # Git ignore rules
├── package.json            # Project dependencies
├── tailwind.config.js      # Tailwind configuration
├── vite.config.js          # Vite configuration
└── README.md               # Project documentation
```

## 🎯 Usage

1. **Search for Images**: Enter a keyword in the search bar (e.g., "nature", "technology", "animals")
2. **Browse Results**: Scroll through the responsive grid of images
3. **View Details**: Hover over images to see likes, views, and photographer info
4. **Open Original**: Click the external link icon to view the image on Pixabay

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality

This project follows industry best practices:

- ✅ **Component-based architecture** - Modular, reusable components
- ✅ **Separation of concerns** - API logic separated from UI components
- ✅ **Error handling** - Comprehensive error messages and fallbacks
- ✅ **Loading states** - User feedback during async operations
- ✅ **Responsive design** - Mobile-first approach
- ✅ **Code documentation** - JSDoc comments for functions and components
- ✅ **Environment variables** - Secure API key management

## 🌐 API Information

This application uses the [Pixabay API](https://pixabay.com/api/docs/), which provides:
- Free tier with 5,000 requests per hour
- Over 4.4 million high-quality images
- No attribution required
- Commercial use allowed

### API Rate Limits

- **Free tier**: 5,000 requests/hour
- **Results per page**: Maximum 200 images

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Images provided by [Pixabay](https://pixabay.com/)
- Built with [React](https://react.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Bundled with [Vite](https://vitejs.dev/)

## 📞 Support

If you encounter any issues or have questions:
1. Check the [Pixabay API Documentation](https://pixabay.com/api/docs/)
2. Review this README
3. Open an issue in the repository

---

**Made with ❤️ using React, Vite, and Tailwind CSS**
