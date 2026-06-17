import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.starlearn.english",
  appName: "小花学习启蒙",
  webDir: "dist",
  server: {
    androidScheme: "https"
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: "#fef9ef",
      showSpinner: false
    },
    StatusBar: {
      style: "LIGHT",
      backgroundColor: "#fef9ef"
    }
  }
};

export default config;
