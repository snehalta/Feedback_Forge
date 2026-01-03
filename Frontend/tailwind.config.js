export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
   extend: {
  animation: {
    'ping-slow': 'ping 4s cubic-bezier(0, 0, 0.2, 1) infinite',
  },
  boxShadow: {
    neomorph: '8px 8px 16px #babecc, -8px -8px 16px #ffffff',
  },
}


  },
  plugins: [],
};