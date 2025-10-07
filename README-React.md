# 🎁 Airdrop Eligibility Checker - React Version

A modern Web3 educational project built with React that demonstrates how to use Merkle trees for airdrop eligibility verification. This application allows users to check if their Ethereum address is eligible for a token airdrop using cryptographic proofs.

## 🌟 Features

- **⚛️ React 18** - Modern React with hooks and functional components
- **🌳 Merkle Tree Verification** - Uses proper Solidity-compatible hashing with `ethers.js`
- **🎨 Modern UI** - Beautiful, responsive design with gradient backgrounds and animations
- **🔧 Custom Hooks** - Clean separation of logic with `useMerkleTree` hook
- **📱 Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **🎯 Component Architecture** - Modular, reusable React components
- **🚀 Hot Reloading** - Instant development feedback with Create React App
- **📦 Production Ready** - Optimized build for deployment

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**

### Installation & Setup

1. **Clone or download** this repository
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm start
   ```
4. **Open your browser** and navigate to `http://localhost:3000`

The app will automatically reload when you make changes to the code!

## 📁 Project Structure

```
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # React components
│   │   ├── Header.js           # Main header component
│   │   ├── Header.css          # Header styles
│   │   ├── AddressInput.js     # Address input form
│   │   ├── AddressInput.css    # Input styles
│   │   ├── ResultsCard.js      # Results display
│   │   ├── ResultsCard.css     # Results styles
│   │   ├── InfoCard.js         # Educational info
│   │   └── InfoCard.css        # Info styles
│   ├── hooks/                  # Custom React hooks
│   │   └── useMerkleTree.js    # Merkle tree logic hook
│   ├── utils/                  # Utility functions
│   │   └── merkleUtils.js      # Merkle tree utilities
│   ├── App.js                  # Main App component
│   ├── App.css                 # App styles
│   ├── index.js                # React entry point
│   └── index.css               # Global styles
├── package.json                # Dependencies and scripts
└── README-React.md             # This file
```

## 🔧 How It Works

### 1. Component Architecture

The app is built with a clean component architecture:

- **App.js** - Main container that manages global state
- **Header** - Displays title and subtitle
- **AddressInput** - Handles user input and form submission
- **ResultsCard** - Shows eligibility results and proofs
- **InfoCard** - Educational content about Merkle trees

### 2. Custom Hook Pattern

The `useMerkleTree` hook encapsulates all Merkle tree logic:

```javascript
const {
    merkleTree,
    merkleRoot,
    isLoading,
    error,
    checkEligibility,
    isChecking,
    result
} = useMerkleTree();
```

### 3. Utility Functions

The `merkleUtils.js` module contains pure functions for:
- Building Merkle trees
- Creating leaf hashes
- Generating and verifying proofs
- Address validation

### 4. State Management

The app uses React's built-in state management:
- **useState** for component state
- **useEffect** for side effects
- **useCallback** for optimized functions

## 🎨 Customization

### Adding More Addresses

Edit the `whitelist` array in `src/utils/merkleUtils.js`:

```javascript
export const whitelist = [
    { address: "0xYourAddress", amount: 1000 },
    // Add more entries...
];
```

### Changing Token Symbol

Update the `TOKEN_SYMBOL` constant in `src/utils/merkleUtils.js`:

```javascript
export const TOKEN_SYMBOL = 'YOUR_TOKEN';
```

### Styling

Each component has its own CSS file for easy customization:
- Modify `src/App.css` for global app styles
- Update individual component CSS files for specific styling
- The design uses CSS custom properties for easy theming

## 🧪 Testing

Try these sample addresses from the whitelist:

- `0x1234567890123456789012345678901234567890` (100 MYT)
- `0x2345678901234567890123456789012345678901` (250 MYT)
- `0x3456789012345678901234567890123456789012` (50 MYT)

Or try any other valid Ethereum address to see the "not eligible" message.

## 🚀 Available Scripts

- **`npm start`** - Runs the app in development mode
- **`npm run build`** - Builds the app for production
- **`npm test`** - Launches the test runner
- **`npm run eject`** - Ejects from Create React App (one-way operation)

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

### GitHub Pages

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add homepage** to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/airdrop-eligibility-checker-react"
   ```

3. **Deploy**:
   ```bash
   npm run deploy
   ```

### Netlify

1. **Connect your GitHub repository** to Netlify
2. **Set build command**: `npm run build`
3. **Set publish directory**: `build`
4. **Deploy** automatically on every push

### Vercel

1. **Import your GitHub repository** to Vercel
2. **Framework preset**: Create React App
3. **Deploy** with zero configuration

## 🔍 Development Tips

### Hot Reloading

The app uses Create React App's hot reloading. Changes to components will automatically refresh the browser.

### Console Logging

The app includes comprehensive console logging for debugging:
- Merkle tree construction
- Address validation
- Proof generation and verification
- Error handling

### Component Isolation

Each component is self-contained with its own CSS file, making it easy to:
- Test components in isolation
- Reuse components in other projects
- Maintain and update styles

## 📚 Learning Resources

- [React Documentation](https://reactjs.org/docs/getting-started.html)
- [React Hooks](https://reactjs.org/docs/hooks-intro.html)
- [Merkle Trees Explained](https://en.wikipedia.org/wiki/Merkle_tree)
- [Ethers.js Documentation](https://docs.ethers.io/)
- [MerkleTreeJS Documentation](https://github.com/miguelmota/merkletreejs)

## 🛠️ Technical Details

### Dependencies

- **React 18.2.0** - Modern React with concurrent features
- **ethers.js 5.7.2** - Ethereum library for address validation and hashing
- **merkletreejs 0.3.11** - Merkle tree construction and proof generation

### Browser Compatibility

- Modern browsers with ES6+ support
- Chrome 60+, Firefox 55+, Safari 12+, Edge 79+

### Performance

- **Code splitting** - Automatic code splitting with React.lazy
- **Tree shaking** - Unused code is eliminated in production builds
- **Optimized bundles** - Create React App optimizes for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with React and modern web technologies
- Inspired by real-world airdrop mechanisms
- Uses industry-standard libraries and practices
- Designed for Web3 education and learning

---

**Happy coding with React! ⚛️🚀**
