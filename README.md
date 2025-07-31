# 💬 MyChatBot - Next.js AI Chatbot with Gemini API

A modern, secure AI chatbot built with Next.js and Google's Gemini API, featuring file upload capabilities and a beautiful UI.

## ✨ Features

- 🤖 **AI-Powered Conversations**: Powered by Google's Gemini 1.5 Flash model
- 📎 **File Upload Support**: Upload and analyze images, text files, and PDFs
- 🔒 **Secure API Integration**: Server-side API calls with environment variables
- 🎨 **Modern UI**: Beautiful, responsive design with dark mode support
- ⚡ **Real-time Chat**: Smooth, real-time conversation experience
- 📱 **Mobile Friendly**: Fully responsive design for all devices

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- A Google AI API key (get one at [Google AI Studio](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd mychatbot_2
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   
   Then edit `.env.local` and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   NEXT_PUBLIC_APP_NAME=MyChatBot
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|---------|
| `GEMINI_API_KEY` | Your Google AI API key | Yes |
| `NEXT_PUBLIC_APP_NAME` | Application name | No |

### Supported File Types

- **Images**: JPEG, PNG, GIF, WebP
- **Documents**: PDF, Plain text files
- **Size Limit**: 10MB per file

## 🏗️ Project Structure

```
src/
├── app/
│   ├── api/chat/          # Secure API route for Gemini
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main chat interface
├── components/ui/         # Reusable UI components
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   └── scroll-area.tsx
└── lib/                   # Utility functions
```

## 🔒 Security Features

- **Server-side API calls**: API keys are never exposed to the client
- **File validation**: Strict file type and size validation
- **Environment variables**: Sensitive data stored securely
- **Error handling**: Graceful error handling and user feedback

## 🎨 UI Components

Built with:
- **Tailwind CSS**: For styling
- **Radix UI**: For accessible components
- **Lucide React**: For icons
- **shadcn/ui**: For component library

## 📝 Usage

1. **Text Chat**: Type your message and press Enter or click Send
2. **File Upload**: Click the upload button to attach files
3. **File Analysis**: The AI can analyze uploaded images and documents
4. **Multi-turn Conversations**: Maintain context across multiple messages

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

This app can be deployed on any platform that supports Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

## 🛠️ Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Adding New Features

1. **API Routes**: Add new routes in `src/app/api/`
2. **Components**: Create reusable components in `src/components/`
3. **Styling**: Use Tailwind CSS classes
4. **Types**: Add TypeScript types for better development experience

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Troubleshooting

### Common Issues

**"API key not configured" error**:
- Make sure you've created `.env.local` file
- Verify your Gemini API key is correct
- Restart the development server after adding environment variables

**File upload not working**:
- Check file size (must be under 10MB)
- Verify file type is supported
- Check browser console for errors

**Build errors**:
- Run `npm install` to ensure all dependencies are installed
- Check for TypeScript errors with `npm run lint`

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Review the [Next.js documentation](https://nextjs.org/docs)
3. Check the [Google AI documentation](https://ai.google.dev/docs)

---

**Built with ❤️ using Next.js and Google Gemini AI**
