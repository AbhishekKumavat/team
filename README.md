# Interactive Team Section

A modern, responsive team showcase with smooth animations and interactive hover effects.

## 🌟 Features

- **Responsive Design**: Works beautifully on all device sizes
- **Smooth Animations**: Powered by GSAP for professional-grade transitions
- **Interactive Elements**: Hover effects with elastic animations
- **Modern Aesthetics**: Gradient backgrounds and glass-morphism effects
- **Performance Optimized**: Efficient CSS and JavaScript implementation

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/AbhishekKumavat/team.git
cd team
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 🎨 Customization

### Changing Team Members
1. Replace images in the `public/` folder (img1.jpeg, img2.jpeg, etc.)
2. Update names in `index.html`:
   ```html
   <div class="img" data-name="NewName"><img src="/img1.jpeg" alt="NewName" /></div>
   ```
3. Update corresponding names in the profile-names section

### Styling
- Modify `styles.css` for visual changes
- Adjust colors, fonts, and animations
- Responsive breakpoints can be found at the bottom of the CSS file

## 📁 Project Structure

```
team/
├── public/
│   ├── img1.jpeg
│   ├── img2.jpeg
│   └── ... (team member images)
├── index.html
├── styles.css
├── script.js
├── package.json
└── vite.config.js
```

## 🛠️ Technologies Used

- **Vite**: Fast build tool and development server
- **GSAP**: GreenSock Animation Platform for smooth animations
- **CSS3**: Modern styling with gradients and transforms
- **JavaScript (ES6+)**: Interactive functionality

## 📱 Responsive Breakpoints

- **Desktop**: 900px and above
- **Tablet**: 600px - 900px
- **Mobile**: Below 600px

## 🔧 Configuration

The project uses Vite for building. Configuration can be found in `vite.config.js`.

## 🎯 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📄 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

---
Built with ❤️ using modern web technologies