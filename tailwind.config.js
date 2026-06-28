/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#16263D", // 메인 컬러 (밤)
        leaf: "#B8E36A", // 포인트 컬러 (새벽 빛)
        canvas: "#F7F6F1", // 배경
        muted: "#6B7280", // 보조 텍스트
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      borderRadius: {
        card: "16px",
      },
      maxWidth: {
        app: "430px",
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(22, 38, 61, 0.18)",
      },
    },
  },
  plugins: [],
};
